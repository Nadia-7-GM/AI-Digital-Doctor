
import json

from datetime import date, datetime, timezone

from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    Request,
    Response,
    status,
)
from app.core.auth import get_current_user
from app.core.roles import get_admin_user

from pydantic import ValidationError
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session
from starlette.datastructures import UploadFile

from app.database import get_db
from app.models.user import User
from app.models.doctor import Doctor

from app.models.doctor_application import (
    DoctorApplication,
    DoctorApplicationQualification,
    DoctorApplicationDocument,
)

from app.schemas.doctor_application import (
    ApplicationFields,
    ApplicationView,
    ApplicationDetailView,
    ReviewInput,
)

from app.services.doctor_application_files import (
    encrypt_field,
    decrypt_field,
    store_file,
    read_file,
    remove_file,
)


# Use the existing authentication dependencies.
# If get_current_user lives elsewhere in your project,
# import the SAME dependency used by /auth/me.
from app.core.roles import get_current_user, get_admin_user


router = APIRouter()
admin_router = APIRouter()

# Must match the existing Doctor model's approved status.
DOCTOR_APPROVED_STATUS = "approved"


@router.post(
    "/apply",
    response_model=ApplicationView,
    status_code=status.HTTP_201_CREATED,
)
async def submit_application(
    request: Request,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    if current_user.role != "Patient":
        raise HTTPException(
            403,
            "Only Patient accounts may submit this application",
        )

    account = db.get(User, current_user.id)

    if account is None:
        raise HTTPException(401, "Account not found")

    existing_application = (
        db.query(DoctorApplication.id)
        .filter(DoctorApplication.user_id == current_user.id)
        .first()
    )

    existing_doctor = (
        db.query(Doctor.id)
        .filter(Doctor.user_id == current_user.id)
        .first()
    )

    if existing_application or existing_doctor:
        raise HTTPException(
            409,
            "A doctor application or doctor account already exists",
        )

    async with request.form(
        max_files=25,
        max_fields=130,
    ) as form:

        def text_field(
            name: str,
            optional: bool = False,
        ) -> str:
            item = form.get(name)

            if item is None and optional:
                return ""

            if not isinstance(item, str):
                raise HTTPException(
                    422,
                    f"Invalid or missing field: {name}",
                )

            return item.strip()

        try:
            qualifications_json = json.loads(
                text_field("qualifications_json")
            )

            consent_json = json.loads(
                text_field("consent_flags")
            )
        except (ValueError, TypeError):
            raise HTTPException(
                422,
                "Qualifications or consents contain invalid JSON",
            )

        raw_data = {
            "full_name": text_field("full_name"),
            "email": account.email,
            "date_of_birth": text_field("date_of_birth"),
            "gender": text_field("gender"),
            "phone": text_field("phone"),
            "practice_country": text_field("practice_country"),
            "nationality": text_field("nationality"),
            "id_type": text_field("id_type"),
            "id_number": text_field("id_number"),
            "medical_council": text_field("medical_council"),
            "license_number": text_field("license_number"),
            "license_issue_date": text_field(
                "license_issue_date"
            ),
            "license_expiry_date": text_field(
                "license_expiry_date"
            ),
            "license_type": text_field("license_type"),
            "disciplinary_history": text_field(
                "disciplinary_history"
            ),
            "disciplinary_details": text_field(
                "disciplinary_details", True
            ),
            "specialization": text_field("specialization"),
            "specialist_registration_number": text_field(
                "specialist_registration_number", True
            ),
            "experience_years": text_field("experience_years"),
            "hospital_clinic": text_field("hospital_clinic"),
            "insurance_provider": text_field(
                "insurance_provider", True
            ),
            "policy_number": text_field(
                "policy_number", True
            ),
            "policy_expiry_date": text_field(
                "policy_expiry_date", True
            ) or None,
            "licensed_scope": text_field("licensed_scope"),
            "qualifications": qualifications_json,
            "consent_flags": consent_json,
        }

        try:
            data = ApplicationFields.model_validate(raw_data)
        except ValidationError as exc:
            raise HTTPException(
                422,
                exc.errors(include_context=False),
            )

        license_in_application = (
            db.query(DoctorApplication.id)
            .filter(
                DoctorApplication.license_number == data.license_number,
                DoctorApplication.status.in_(
                    ["pending", "approved"]
                ),
            )
            .first()
        )

        license_in_doctor = (
            db.query(Doctor.id)
            .filter(
                Doctor.license_number == data.license_number
            )
            .first()
        )

        if license_in_application or license_in_doctor:
            raise HTTPException(
                409,
                "This medical license number is already in use",
            )

        def upload(
            name: str,
            required: bool = True,
        ) -> UploadFile | None:
            item = form.get(name)

            if item is None and not required:
                return None

            if not isinstance(item, UploadFile) or not item.filename:
                raise HTTPException(
                    422,
                    f"Required document missing: {name}",
                )

            return item

        documents = [
            ("id_front", upload("id_front"), None),
            ("id_back", upload("id_back"), None),
            ("id_selfie", upload("id_selfie"), None),
            (
                "license_certificate",
                upload("license_certificate"),
                None,
            ),
        ]

        if data.specialization != "General physician":
            documents.append(
                (
                    "specialist_certificate",
                    upload("specialist_certificate"),
                    None,
                )
            )

        foreign_qualification = any(
            q.country != data.practice_country
            for q in data.qualifications
        )

        if foreign_qualification:
            documents.append(
                (
                    "good_standing_certificate",
                    upload("good_standing_certificate"),
                    None,
                )
            )

        for qualification in data.qualifications:
            documents.append(
                (
                    "qualification_certificate",
                    upload(
                        f"qualification_certificate_{qualification.id}"
                    ),
                    qualification.id,
                )
            )

        for name in ("cv", "insurance_certificate"):
            file = upload(name, required=False)

            if file is not None:
                documents.append((name, file, None))

        if len(documents) > 25:
            raise HTTPException(413, "Too many uploaded documents")

        written_files = []

        try:
            application = DoctorApplication(
                user_id=account.id,
                status="pending",
                legal_full_name=data.full_name,
                practice_country=data.practice_country,
                nationality=data.nationality,
                id_type=data.id_type,
                id_number_encrypted=encrypt_field(
                    data.id_number
                ),
                medical_council=data.medical_council,
                license_number=data.license_number,
                license_issue_date=data.license_issue_date,
                license_expiry_date=data.license_expiry_date,
                license_type=data.license_type,
                disciplinary_history=data.disciplinary_history,
                disciplinary_details=(
                    data.disciplinary_details or None
                ),
                specialization=data.specialization,
                specialist_registration_number=(
                    data.specialist_registration_number or None
                ),
                experience_years=data.experience_years,
                hospital_clinic=data.hospital_clinic,
                insurance_provider=(
                    data.insurance_provider or None
                ),
                policy_number_encrypted=(
                    encrypt_field(data.policy_number)
                    if data.policy_number
                    else None
                ),
                policy_expiry_date=data.policy_expiry_date,
                licensed_scope=data.licensed_scope,
            )

            # Existing User fields are reused.
            # User.full_name stays unchanged while pending.
            account.date_of_birth = (
                data.date_of_birth.isoformat()
            )
            account.gender = data.gender
            account.phone = data.phone

            db.add(application)
            db.flush()

            qualification_ids = {}

            for q in data.qualifications:
                saved_qualification = (
                    DoctorApplicationQualification(
                        application_id=application.id,
                        frontend_id=q.id,
                        country=q.country,
                        university=(
                            q.otherUniversity.strip()
                            if q.university == "Other (not listed)"
                            else q.university
                        ),
                        degree=q.degree,
                        graduation_year=q.graduationYear,
                    )
                )

                db.add(saved_qualification)
                db.flush()

                qualification_ids[q.id] = (
                    saved_qualification.id
                )

            for (
                document_type,
                uploaded_file,
                frontend_qualification_id,
            ) in documents:

                stored_data = await store_file(
                    uploaded_file,
                    is_cv=(document_type == "cv"),
                )

                written_files.append(
                    stored_data["storage_name"]
                )

                db.add(
                    DoctorApplicationDocument(
                        application_id=application.id,
                        qualification_id=qualification_ids.get(
                            frontend_qualification_id
                        ),
                        document_type=document_type,
                        **stored_data,
                    )
                )

            db.commit()
            db.refresh(application)

            return application

        except IntegrityError:
            db.rollback()

            for filename in written_files:
                remove_file(filename)

            raise HTTPException(
                409,
                "Application already exists or license number conflicts",
            )

        except Exception:
            db.rollback()

            for filename in written_files:
                remove_file(filename)

            raise


@router.get(
    "/application/me",
    response_model=ApplicationView,
)
def get_my_application(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    application = (
        db.query(DoctorApplication)
        .filter(
            DoctorApplication.user_id == current_user.id
        )
        .first()
    )

    if application is None:
        raise HTTPException(
            404,
            "No doctor application found",
        )

    return application


@admin_router.get(
    "/doctor-applications",
    response_model=list[ApplicationView],
)
def list_doctor_applications(
    status_filter: str | None = None,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user),
):
    query = db.query(DoctorApplication)

    if status_filter:
        if status_filter not in (
            "pending",
            "approved",
            "rejected",
        ):
            raise HTTPException(
                422,
                "Unsupported status filter",
            )

        query = query.filter(
            DoctorApplication.status == status_filter
        )

    return (
        query.order_by(
            DoctorApplication.created_at.desc()
        )
        .limit(200)
        .all()
    )


@admin_router.get(
    "/doctor-applications/{application_id}",
    response_model=ApplicationDetailView,
)
def get_application_details(
    application_id: int,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user),
):
    application = db.get(
        DoctorApplication,
        application_id,
    )

    if application is None:
        raise HTTPException(
            404,
            "Application not found",
        )

    detail = ApplicationDetailView.model_validate(
        application
    )

    return detail.model_copy(
        update={
            "id_number": decrypt_field(
                application.id_number_encrypted
            ),
            "policy_number": (
                decrypt_field(
                    application.policy_number_encrypted
                )
                if application.policy_number_encrypted
                else None
            ),
        }
    )


@admin_router.get(
    "/doctor-applications/{application_id}/documents/{document_id}"
)
def download_application_document(
    application_id: int,
    document_id: int,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user),
):
    document = (
        db.query(DoctorApplicationDocument)
        .filter(
            DoctorApplicationDocument.application_id == application_id,
            DoctorApplicationDocument.id == document_id,
        )
        .first()
    )

    if document is None:
        raise HTTPException(
            404,
            "Document not found",
        )

    content = read_file(document.storage_name)

    return Response(
        content=content,
        media_type="application/octet-stream",
        headers={
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff",
            "Content-Disposition": (
                f'attachment; filename="document-{document.id}"'
            ),
        },
    )


@admin_router.patch(
    "/doctor-applications/{application_id}/review",
    response_model=ApplicationView,
)
def review_doctor_application(
    application_id: int,
    decision: ReviewInput,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user),
):
    application = (
        db.query(DoctorApplication)
        .filter(
            DoctorApplication.id == application_id
        )
        .with_for_update()
        .first()
    )

    if application is None:
        raise HTTPException(
            404,
            "Application not found",
        )

    if application.status != "pending":
        raise HTTPException(
            409,
            "Application is no longer pending",
        )

    if application.user_id == admin.id:
        raise HTTPException(
            403,
            "You cannot review your own application",
        )

    try:
        if decision.decision == "approved":
            if application.license_expiry_date <= date.today():
                raise HTTPException(
                    409,
                    "Medical license has expired",
                )

            account = (
                db.query(User)
                .filter(
                    User.id == application.user_id
                )
                .with_for_update()
                .first()
            )

            if account is None:
                raise HTTPException(
                    404,
                    "Applicant account not found",
                )

            existing_doctor = (
                db.query(Doctor)
                .filter(
                    Doctor.user_id == account.id
                )
                .first()
            )

            if existing_doctor:
                raise HTTPException(
                    409,
                    "A Doctor record already exists",
                )

            degree_summary = ", ".join(
                q.degree for q in application.qualifications
            )

            new_doctor = Doctor(
                user_id=account.id,
                specialization=application.specialization,
                qualification=degree_summary[:255],
                license_number=application.license_number,
                verification_status=DOCTOR_APPROVED_STATUS,
                experience_years=application.experience_years,
                hospital_clinic=application.hospital_clinic,
            )

            db.add(new_doctor)

            # Apply verified legal name only after approval.
            account.full_name = application.legal_full_name

            # Existing project role spelling.
            account.role = "Doctor"

        application.status = decision.decision
        application.review_notes = (
            decision.review_notes.strip()
        )
        application.reviewed_by = admin.id
        application.reviewed_at = datetime.now(timezone.utc)

        db.commit()
        db.refresh(application)

        return application

    except HTTPException:
        db.rollback()
        raise

    except IntegrityError:
        db.rollback()

        raise HTTPException(
            409,
            "Approval conflicts with an existing Doctor record",
        )
