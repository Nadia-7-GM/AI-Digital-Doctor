from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.models.consultation import Consultation
from app.models.doctor import Doctor
from app.models.user import User
from app.schemas.consultation import ConsultationCreate


def create_consultation(
    db: Session,
    doctor: Doctor,
    data: ConsultationCreate,
):
    patient = (
        db.query(User)
        .filter(
            User.id == data.patient_id,
            func.lower(User.role) == "patient",
        )
        .first()
    )

    if not patient:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Patient not found.",
        )

    consultation = Consultation(
        doctor_id=doctor.id,
        patient_id=data.patient_id,
        appointment_id=data.appointment_id,
        symptoms=data.symptoms,
        diagnosis=data.diagnosis,
        prescription=data.prescription,
        notes=data.notes,
        status="completed",
    )

    db.add(consultation)
    db.commit()
    db.refresh(consultation)

    return consultation


def get_doctor_consultations(
    db: Session,
    doctor: Doctor,
):
    return (
        db.query(Consultation)
        .filter(Consultation.doctor_id == doctor.id)
        .order_by(Consultation.created_at.desc())
        .all()
    )