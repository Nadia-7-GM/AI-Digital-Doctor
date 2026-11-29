from datetime import datetime

from pydantic import BaseModel, Field


class ConsultationCreate(BaseModel):
    patient_id: int

    appointment_id: int | None = None

    symptoms: str | None = None

    diagnosis: str = Field(
        ...,
        min_length=2,
    )

    prescription: str | None = None

    notes: str | None = None


class ConsultationResponse(BaseModel):
    id: int
    doctor_id: int
    patient_id: int
    appointment_id: int | None = None

    symptoms: str | None = None
    diagnosis: str
    prescription: str | None = None
    notes: str | None = None

    status: str
    created_at: datetime

    patient_name: str | None = None

    model_config = {
        "from_attributes": True
    }