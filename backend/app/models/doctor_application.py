
from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    Date,
    DateTime,
    ForeignKey,
    UniqueConstraint,
)
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from app.database import Base


class DoctorApplication(Base):
    __tablename__ = "doctor_applications"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False,
        unique=True,
        index=True,
    )

    status = Column(
        String(24),
        nullable=False,
        default="pending",
        server_default="pending",
    )

    legal_full_name = Column(String(100), nullable=False)

    practice_country = Column(String(100), nullable=False)
    nationality = Column(String(100), nullable=False)

    id_type = Column(String(50), nullable=False)
    id_number_encrypted = Column(Text, nullable=False)

    medical_council = Column(String(200), nullable=False)
    license_number = Column(
        String(120),
        nullable=False,
        index=True,
    )

    license_issue_date = Column(Date, nullable=False)
    license_expiry_date = Column(Date, nullable=False)
    license_type = Column(String(60), nullable=False)

    disciplinary_history = Column(String(3), nullable=False)
    disciplinary_details = Column(Text, nullable=True)

    specialization = Column(String(120), nullable=False)
    specialist_registration_number = Column(
        String(120),
        nullable=True,
    )

    experience_years = Column(Integer, nullable=False)
    hospital_clinic = Column(String(200), nullable=False)

    insurance_provider = Column(String(200), nullable=True)
    policy_number_encrypted = Column(Text, nullable=True)
    policy_expiry_date = Column(Date, nullable=True)

    licensed_scope = Column(Text, nullable=False)

    consent_accepted_at = Column(
        DateTime(timezone=True),
        nullable=False,
        server_default=func.now(),
    )

    reviewed_by = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=True,
    )
    reviewed_at = Column(DateTime(timezone=True), nullable=True)
    review_notes = Column(Text, nullable=True)

    created_at = Column(
        DateTime(timezone=True),
        nullable=False,
        server_default=func.now(),
    )

    updated_at = Column(
        DateTime(timezone=True),
        nullable=False,
        server_default=func.now(),
        onupdate=func.now(),
    )

    applicant = relationship(
        "User",
        foreign_keys=[user_id],
    )

    qualifications = relationship(
        "DoctorApplicationQualification",
        back_populates="application",
        cascade="all, delete-orphan",
    )

    documents = relationship(
        "DoctorApplicationDocument",
        back_populates="application",
        cascade="all, delete-orphan",
    )

    @property
    def full_name(self):
        return self.legal_full_name

    @property
    def email(self):
        return self.applicant.email

    @property
    def date_of_birth(self):
        return self.applicant.date_of_birth

    @property
    def gender(self):
        return self.applicant.gender

    @property
    def phone(self):
        return self.applicant.phone


class DoctorApplicationQualification(Base):
    __tablename__ = "doctor_application_qualifications"

    __table_args__ = (
        UniqueConstraint(
            "application_id",
            "frontend_id",
            name="uq_doc_app_qualification_source",
        ),
    )

    id = Column(Integer, primary_key=True)

    application_id = Column(
        Integer,
        ForeignKey(
            "doctor_applications.id",
            ondelete="CASCADE",
        ),
        nullable=False,
        index=True,
    )

    frontend_id = Column(Integer, nullable=False)

    country = Column(String(100), nullable=False)
    university = Column(String(255), nullable=False)
    degree = Column(String(120), nullable=False)
    graduation_year = Column(Integer, nullable=False)

    application = relationship(
        "DoctorApplication",
        back_populates="qualifications",
    )


class DoctorApplicationDocument(Base):
    __tablename__ = "doctor_application_documents"

    id = Column(Integer, primary_key=True)

    application_id = Column(
        Integer,
        ForeignKey(
            "doctor_applications.id",
            ondelete="CASCADE",
        ),
        nullable=False,
        index=True,
    )

    qualification_id = Column(
        Integer,
        ForeignKey("doctor_application_qualifications.id"),
        nullable=True,
    )

    document_type = Column(String(80), nullable=False)

    original_filename = Column(String(180), nullable=False)

    storage_name = Column(
        String(80),
        nullable=False,
        unique=True,
    )

    mime_type = Column(String(120), nullable=False)
    byte_size = Column(Integer, nullable=False)
    sha256 = Column(String(64), nullable=False)

    created_at = Column(
        DateTime(timezone=True),
        nullable=False,
        server_default=func.now(),
    )

    application = relationship(
        "DoctorApplication",
        back_populates="documents",
    )
