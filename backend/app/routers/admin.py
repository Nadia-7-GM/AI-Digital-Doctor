from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    status,
)

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.user import User
from app.models.doctor import Doctor

from app.schemas.doctor import (
    DoctorResponse,
    DoctorVerificationUpdate,
)

from app.core.roles import get_admin_user


router = APIRouter()


# =========================================================
# HELPER
# =========================================================

def build_doctor_response(
    doctor: Doctor,
    user: User,
) -> DoctorResponse:

    return DoctorResponse(
        id=doctor.id,
        user_id=doctor.user_id,
        full_name=user.full_name,
        email=user.email,
        phone=user.phone,
        specialization=doctor.specialization,
        qualification=doctor.qualification,
        license_number=doctor.license_number,
        verification_status=doctor.verification_status,
        profile_image=doctor.profile_image,
        bio=doctor.bio,
        experience_years=doctor.experience_years,
        hospital_clinic=doctor.hospital_clinic,
    )


# =========================================================
# HEALTH
# =========================================================

@router.get("/health")
def admin_health():

    return {
        "status": "Admin router is working"
    }


# =========================================================
# ALL DOCTOR APPLICATIONS
# =========================================================

@router.get(
    "/doctors",
    response_model=list[DoctorResponse],
)
def get_all_doctors(
    admin: User = Depends(get_admin_user),
    db: Session = Depends(get_db),
):

    doctors = (
        db.query(Doctor)
        .order_by(Doctor.id.desc())
        .all()
    )

    result = []

    for doctor in doctors:

        user = (
            db.query(User)
            .filter(User.id == doctor.user_id)
            .first()
        )

        if user:
            result.append(
                build_doctor_response(
                    doctor,
                    user,
                )
            )

    return result


# =========================================================
# PENDING DOCTOR APPLICATIONS
# =========================================================

@router.get(
    "/doctors/pending",
    response_model=list[DoctorResponse],
)
def get_pending_doctors(
    admin: User = Depends(get_admin_user),
    db: Session = Depends(get_db),
):

    doctors = (
        db.query(Doctor)
        .filter(
            Doctor.verification_status == "pending"
        )
        .order_by(Doctor.id.desc())
        .all()
    )

    result = []

    for doctor in doctors:

        user = (
            db.query(User)
            .filter(User.id == doctor.user_id)
            .first()
        )

        if user:
            result.append(
                build_doctor_response(
                    doctor,
                    user,
                )
            )

    return result


# =========================================================
# APPROVE / REJECT DOCTOR
# =========================================================

@router.patch(
    "/doctors/{doctor_id}/verification",
    response_model=DoctorResponse,
)
def update_doctor_verification(
    doctor_id: int,
    data: DoctorVerificationUpdate,
    admin: User = Depends(get_admin_user),
    db: Session = Depends(get_db),
):

    doctor = (
        db.query(Doctor)
        .filter(Doctor.id == doctor_id)
        .first()
    )

    if not doctor:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Doctor application not found."
        )

    user = (
        db.query(User)
        .filter(User.id == doctor.user_id)
        .first()
    )

    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Doctor user account not found."
        )

    doctor.verification_status = (
        data.verification_status
    )

    db.commit()
    db.refresh(doctor)

    return build_doctor_response(
        doctor,
        user,
    )