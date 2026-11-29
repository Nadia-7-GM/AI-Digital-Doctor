from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.doctor import Doctor
from app.core.roles import get_approved_doctor

from app.schemas.appointment import (
    AppointmentResponse,
    AppointmentStatusUpdate,
)

from app.services.appointment_service import (
    get_doctor_appointments,
    update_appointment_status,
)


router = APIRouter()


def build_appointment_response(appointment):
    return AppointmentResponse(
        id=appointment.id,
        patient_id=appointment.patient_id,
        doctor_id=appointment.doctor_id,
        appointment_date=appointment.appointment_date,
        reason=appointment.reason,
        status=appointment.status,
        created_at=appointment.created_at,
        patient_name=(
            appointment.patient.full_name
            if appointment.patient
            else None
        ),
    )


@router.get(
    "/doctor",
    response_model=list[AppointmentResponse],
)
def doctor_appointments(
    doctor: Doctor = Depends(get_approved_doctor),
    db: Session = Depends(get_db),
):
    appointments = get_doctor_appointments(
        db,
        doctor,
    )

    return [
        build_appointment_response(item)
        for item in appointments
    ]


@router.patch(
    "/{appointment_id}/status",
    response_model=AppointmentResponse,
)
def change_appointment_status(
    appointment_id: int,
    data: AppointmentStatusUpdate,
    doctor: Doctor = Depends(get_approved_doctor),
    db: Session = Depends(get_db),
):
    appointment = update_appointment_status(
        db=db,
        doctor=doctor,
        appointment_id=appointment_id,
        new_status=data.status,
    )

    return build_appointment_response(appointment)