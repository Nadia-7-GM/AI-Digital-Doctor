from pydantic import BaseModel, Field


class PreferencesResponse(BaseModel):
    response_style: str
    timezone: str
    language: str
    chat_history: bool
    medical_records: bool
    medical_consent: bool

    model_config = {
        "from_attributes": True
    }


class ProfileUpdate(BaseModel):
    full_name: str = Field(
        ...,
        min_length=2,
        max_length=100,
    )
    date_of_birth: str | None = None
    gender: str | None = None
    phone: str | None = None


class PreferencesUpdate(BaseModel):
    response_style: str = Field(
        default="Default",
        min_length=1,
        max_length=50,
    )

    timezone: str = Field(
        default="UTC",
        min_length=1,
        max_length=100,
    )

    language: str = Field(
        default="English",
        min_length=1,
        max_length=50,
    )

    chat_history: bool = True

    medical_records: bool = True

    medical_consent: bool = False