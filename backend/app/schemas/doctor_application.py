
from datetime import date, datetime
from typing import Literal

from pydantic import (
    BaseModel,
    ConfigDict,
    Field,
    field_validator,
    model_validator,
)


class QualificationInput(BaseModel):
    model_config = ConfigDict(extra="forbid")

    id: int = Field(ge=1)
    country: str = Field(min_length=1, max_length=100)
    university: str = Field(min_length=1, max_length=255)
    otherUniversity: str = Field(default="", max_length=255)
    degree: str = Field(min_length=1, max_length=120)
    graduationYear: int = Field(ge=1950, le=date.today().year)

    @model_validator(mode="after")
    def validate_university(self):
        if (
            self.university == "Other (not listed)"
            and not self.otherUniversity.strip()
        ):
            raise ValueError(
                "University name is required when Other is selected"
            )
        return self


class ApplicationFields(BaseModel):
    full_name: str = Field(min_length=2, max_length=100)
    email: str = Field(min_length=3, max_length=255)
    date_of_birth: date
    gender: str = Field(min_length=1, max_length=20)
    phone: str = Field(min_length=6, max_length=30)

    practice_country: str = Field(min_length=2, max_length=100)
    nationality: str = Field(min_length=2, max_length=100)

    id_type: str = Field(min_length=2, max_length=50)
    id_number: str = Field(min_length=3, max_length=80)

    medical_council: str = Field(min_length=2, max_length=200)
    license_number: str = Field(min_length=2, max_length=120)
    license_issue_date: date
    license_expiry_date: date
    license_type: str = Field(min_length=2, max_length=60)

    disciplinary_history: Literal["Yes", "No"]
    disciplinary_details: str = Field(default="", max_length=4000)

    specialization: str = Field(min_length=2, max_length=120)
    specialist_registration_number: str = Field(
        default="",
        max_length=120,
    )

    experience_years: int = Field(ge=0, le=70)
    hospital_clinic: str = Field(min_length=2, max_length=200)

    insurance_provider: str = Field(default="", max_length=200)
    policy_number: str = Field(default="", max_length=150)
    policy_expiry_date: date | None = None

    licensed_scope: str = Field(min_length=2, max_length=2000)

    qualifications: list[QualificationInput] = Field(
        min_length=1,
        max_length=12,
    )

    consent_flags: list[bool] = Field(
        min_length=6,
        max_length=6,
    )

    @field_validator(
        "full_name",
        "phone",
        "practice_country",
        "nationality",
        "id_type",
        "id_number",
        "medical_council",
        "license_number",
        "specialization",
        "hospital_clinic",
        "licensed_scope",
    )
    @classmethod
    def not_blank(cls, value: str):
        if not value.strip():
            raise ValueError("Field cannot be empty")
        return value.strip()

    @model_validator(mode="after")
    def validate_application(self):
        today = date.today()

        if self.date_of_birth >= today:
            raise ValueError("Date of birth must be in the past")

        if self.license_issue_date > today:
            raise ValueError(
                "License issue date cannot be in the future"
            )

        if (
            self.license_expiry_date <= today
            or self.license_expiry_date <= self.license_issue_date
        ):
            raise ValueError(
                "A current medical license is required"
            )

        if (
            self.policy_expiry_date
            and self.policy_expiry_date < today
        ):
            raise ValueError("Insurance policy is expired")

        if (
            self.disciplinary_history == "Yes"
            and not self.disciplinary_details.strip()
        ):
            raise ValueError(
                "Explain your disciplinary history"
            )

        if (
            self.specialization != "General physician"
            and not self.specialist_registration_number.strip()
        ):
            raise ValueError(
                "Specialist registration number is required"
            )

        if not all(self.consent_flags):
            raise ValueError(
                "All consent statements must be accepted"
            )

        ids = [q.id for q in self.qualifications]

        if len(ids) != len(set(ids)):
            raise ValueError("Duplicate qualification IDs")

        return self


class QualificationView(BaseModel):
    id: int
    country: str
    university: str
    degree: str
    graduation_year: int

    model_config = ConfigDict(from_attributes=True)


class DocumentView(BaseModel):
    id: int
    document_type: str
    original_filename: str
    byte_size: int

    model_config = ConfigDict(from_attributes=True)


class ApplicationView(BaseModel):
    id: int
    user_id: int
    status: str

    full_name: str
    email: str

    specialization: str
    medical_council: str
    license_number: str
    experience_years: int
    hospital_clinic: str
    practice_country: str

    created_at: datetime
    reviewed_at: datetime | None = None
    review_notes: str | None = None

    model_config = ConfigDict(from_attributes=True)


class ApplicationDetailView(ApplicationView):
    date_of_birth: str | None = None
    gender: str | None = None
    phone: str | None = None

    nationality: str
    id_type: str
    id_number: str | None = None

    license_issue_date: date
    license_expiry_date: date
    license_type: str

    disciplinary_history: str
    disciplinary_details: str | None = None

    specialist_registration_number: str | None = None

    insurance_provider: str | None = None
    policy_number: str | None = None
    policy_expiry_date: date | None = None

    licensed_scope: str

    qualifications: list[QualificationView] = Field(
        default_factory=list
    )

    documents: list[DocumentView] = Field(
        default_factory=list
    )


class ReviewInput(BaseModel):
    decision: Literal["approved", "rejected"]

    review_notes: str = Field(
        min_length=5,
        max_length=2000,
    )

    verified_identity: bool = False
    verified_license: bool = False
    verified_qualifications: bool = False
    verified_scope: bool = False

    @model_validator(mode="after")
    def require_admin_checks(self):
        if self.decision == "approved":
            checks = [
                self.verified_identity,
                self.verified_license,
                self.verified_qualifications,
                self.verified_scope,
            ]

            if not all(checks):
                raise ValueError(
                    "All four verification checks are required "
                    "before approval"
                )

        return self
