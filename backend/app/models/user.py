from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship

from app.database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    full_name = Column(
        String(100),
        nullable=False
    )

    email = Column(
        String(255),
        unique=True,
        index=True,
        nullable=False
    )

    hashed_password = Column(
        String(255),
        nullable=False
    )

    date_of_birth = Column(
        String(10),
        nullable=True
    )

    gender = Column(
        String(20),
        nullable=True
    )

    phone = Column(
        String(30),
        nullable=True
    )

    role = Column(
        String(20),
        nullable=False,
        default="Patient",
        server_default="Patient"
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    doctor = relationship(
        "Doctor",
        back_populates="user",
        uselist=False,
        cascade="all, delete-orphan"
    )