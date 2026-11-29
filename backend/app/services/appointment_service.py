from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.appointment import Appointment
from app.models.doctor import Doctor


def get_doctor_appointments(
    db: Session,
    doctor: Doctor,
):
    return (
        db.query(Appointment)
        .filter(Appointment.doctor_id == doctor.id)
        .order_by(Appointment.appointment_date.desc())
        .all()
    )


def update_appointment_status(
    db: Session,
    doctor: Doctor,
    appointment_id: int,
    new_status: str,
):
    appointment = (
        db.query(Appointment)
        .filter(
            Appointment.id == appointment_id,
            Appointment.doctor_id == doctor.id,
        )
        .first()
    )

    if not appointment:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Appointment not found.",
        )

    appointment.status = new_status

    db.commit()
    db.refresh(appointment)

    return appointment