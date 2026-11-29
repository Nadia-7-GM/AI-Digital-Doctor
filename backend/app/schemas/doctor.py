from pydantic import BaseModel, Field


# =========================================================
# DOCTOR APPLICATION
# =========================================================

class DoctorApplicationCreate(BaseModel):

    specialization: str = Field(
        ...,
        min_length=2,
        max_length=150
    )

    qualification: str = Field(
        ...,
        min_length=2,
        max_length=255
    )

    license_number: str = Field(
        ...,
        min_length=2,
        max_length=100
    )

    experience_years: int = Field(
        ...,
        ge=0,
        le=80
    )

    hospital_clinic: str | None = Field(
        default=None,
        max_length=255
    )

    bio: str | None = None

    profile_image: str | None = None


# =========================================================
# DOCTOR RESPONSE
# =========================================================

class DoctorResponse(BaseModel):

    id: int

    user_id: int

    full_name: str

    email: str

    phone: str | None = None

    specialization: str

    qualification: str

    license_number: str

    verification_status: str

    profile_image: str | None = None

    bio: str | None = None

    experience_years: int | None = None

    hospital_clinic: str | None = None

    model_config = {
        "from_attributes": True
    }


# =========================================================
# DOCTOR VERIFICATION
# =========================================================

class DoctorVerificationUpdate(BaseModel):

    verification_status: str = Field(
        ...,
        pattern="^(approved|rejected)$"
    )

    # =========================================================
# DOCTOR PATIENT RESPONSE
# =========================================================

class DoctorPatientResponse(BaseModel):

    id: int
    full_name: str
    email: str
    date_of_birth: str | None = None
    gender: str | None = None
    phone: str | None = None
    role: str

    model_config = {
        "from_attributes": True
    }