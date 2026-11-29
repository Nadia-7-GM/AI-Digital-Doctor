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
    DoctorApplicationCreate,
    DoctorResponse,
    DoctorPatientResponse,
)

from app.core.auth import get_current_user
from app.core.roles import get_approved_doctor


from app.services.doctor_service import (
    get_all_patients,
    get_patient_by_id,
)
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
# HEALTH CHECK
# =========================================================

@router.get("/health")
def doctor_health():

    return {
        "status": "Doctor router is working"
    }


# =========================================================
# APPLY AS DOCTOR
# =========================================================

@router.post(
    "/apply",
    response_model=DoctorResponse,
    status_code=status.HTTP_201_CREATED,
)
def apply_as_doctor(
    data: DoctorApplicationCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):

    # -----------------------------------------------------
    # Already a doctor?
    # -----------------------------------------------------

    if current_user.role.lower() == "doctor":

        existing_doctor = (
            db.query(Doctor)
            .filter(
                Doctor.user_id == current_user.id
            )
            .first()
        )

        if existing_doctor:

            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Doctor application already exists."
            )

    # -----------------------------------------------------
    # Check existing doctor application
    # -----------------------------------------------------

    existing_application = (
        db.query(Doctor)
        .filter(
            Doctor.user_id == current_user.id
        )
        .first()
    )

    if existing_application:

        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Doctor application already exists."
        )

    # -----------------------------------------------------
    # Check license number
    # -----------------------------------------------------

    license_exists = (
        db.query(Doctor)
        .filter(
            Doctor.license_number == data.license_number
        )
        .first()
    )

    if license_exists:

        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="This license number is already registered."
        )

    # -----------------------------------------------------
    # Create doctor application
    # -----------------------------------------------------

    doctor = Doctor(
        user_id=current_user.id,
        specialization=data.specialization,
        qualification=data.qualification,
        license_number=data.license_number,
        experience_years=data.experience_years,
        hospital_clinic=data.hospital_clinic,
        bio=data.bio,
        profile_image=data.profile_image,
        verification_status="pending",
    )

    # -----------------------------------------------------
    # Change role
    # -----------------------------------------------------

    current_user.role = "Doctor"

    db.add(doctor)

    db.commit()

    db.refresh(doctor)

    return build_doctor_response(
        doctor,
        current_user
    )


# =========================================================
# GET MY DOCTOR PROFILE
# =========================================================

@router.get(
    "/profile",
    response_model=DoctorResponse,
)
def get_doctor_profile(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):

    if current_user.role.lower() != "doctor":

        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Doctor access required."
        )

    doctor = (
        db.query(Doctor)
        .filter(
            Doctor.user_id == current_user.id
        )
        .first()
    )

    if not doctor:

        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Doctor profile not found."
        )

    return build_doctor_response(
        doctor,
        current_user
    )


# =========================================================
# GET MY APPLICATION STATUS
# =========================================================

@router.get(
    "/application-status",
)
def get_application_status(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):

    doctor = (
        db.query(Doctor)
        .filter(
            Doctor.user_id == current_user.id
        )
        .first()
    )

    if not doctor:

        return {
            "has_application": False,
            "verification_status": None,
        }

    return {
        "has_application": True,
        "verification_status": doctor.verification_status,
        "doctor_id": doctor.id,
    }


# =========================================================
# APPROVED DOCTOR TEST
# =========================================================

@router.get(
    "/secure-test",
)
def approved_doctor_test(
    doctor: Doctor = Depends(get_approved_doctor),
):

    return {
        "message": "Doctor access verified successfully.",
        "doctor_id": doctor.id,
        "verification_status": doctor.verification_status,
    }


# =========================================================
# GET ALL PATIENTS
# =========================================================

@router.get(
    "/patients",
    response_model=list[DoctorPatientResponse],
)
def get_doctor_patients(
    doctor: Doctor = Depends(get_approved_doctor),
    db: Session = Depends(get_db),
):

    return get_all_patients(db)


# =========================================================
# GET PATIENT DETAILS
# =========================================================

@router.get(
    "/patients/{patient_id}",
    response_model=DoctorPatientResponse,
)
def get_doctor_patient_details(
    patient_id: int,
    doctor: Doctor = Depends(get_approved_doctor),
    db: Session = Depends(get_db),
):

    return get_patient_by_id(
        db=db,
        patient_id=patient_id,
    )