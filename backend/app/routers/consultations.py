from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.doctor import Doctor
from app.core.roles import get_approved_doctor

from app.schemas.consultation import (
    ConsultationCreate,
    ConsultationResponse,
)

from app.services.consultation_service import (
    create_consultation,
    get_doctor_consultations,
)


router = APIRouter()


def build_consultation_response(consultation):
    return ConsultationResponse(
        id=consultation.id,
        doctor_id=consultation.doctor_id,
        patient_id=consultation.patient_id,
        appointment_id=consultation.appointment_id,
        symptoms=consultation.symptoms,
        diagnosis=consultation.diagnosis,
        prescription=consultation.prescription,
        notes=consultation.notes,
        status=consultation.status,
        created_at=consultation.created_at,
        patient_name=(
            consultation.patient.full_name
            if consultation.patient
            else None
        ),
    )


@router.post(
    "",
    response_model=ConsultationResponse,
    status_code=201,
)
def add_consultation(
    data: ConsultationCreate,
    doctor: Doctor = Depends(get_approved_doctor),
    db: Session = Depends(get_db),
):
    consultation = create_consultation(
        db=db,
        doctor=doctor,
        data=data,
    )

    return build_consultation_response(
        consultation
    )


@router.get(
    "/doctor",
    response_model=list[ConsultationResponse],
)
def doctor_consultations(
    doctor: Doctor = Depends(get_approved_doctor),
    db: Session = Depends(get_db),
):
    consultations = get_doctor_consultations(
        db,
        doctor,
    )

    return [
        build_consultation_response(item)
        for item in consultations
    ]