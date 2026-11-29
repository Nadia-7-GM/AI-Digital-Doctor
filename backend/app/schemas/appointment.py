from datetime import datetime

from pydantic import BaseModel, Field


class AppointmentCreate(BaseModel):
    doctor_id: int
    appointment_date: datetime
    reason: str | None = None


class AppointmentStatusUpdate(BaseModel):
    status: str = Field(
        ...,
        pattern="^(pending|confirmed|completed|cancelled|rejected)$",
    )


class AppointmentResponse(BaseModel):
    id: int
    patient_id: int
    doctor_id: int
    appointment_date: datetime
    reason: str | None = None
    status: str
    created_at: datetime

    patient_name: str | None = None

    model_config = {
        "from_attributes": True
    }