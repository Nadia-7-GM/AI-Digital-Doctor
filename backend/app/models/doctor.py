from sqlalchemy import Column, Integer, String, Text, ForeignKey
from sqlalchemy.orm import relationship

from app.database import Base


class Doctor(Base):
    __tablename__ = "doctors"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        unique=True,
        nullable=False,
        index=True
    )

    specialization = Column(
        String(150),
        nullable=False
    )

    qualification = Column(
        String(255),
        nullable=False
    )

    license_number = Column(
        String(100),
        unique=True,
        nullable=False
    )

    verification_status = Column(
        String(30),
        nullable=False,
        default="pending",
        server_default="pending"
    )

    profile_image = Column(
        String(500),
        nullable=True
    )

    bio = Column(
        Text,
        nullable=True
    )

    experience_years = Column(
        Integer,
        nullable=True
    )

    hospital_clinic = Column(
        String(255),
        nullable=True
    )

    user = relationship(
        "User",
        back_populates="doctor"
    )