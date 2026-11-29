from pydantic import BaseModel, Field


class SymptomRequest(BaseModel):
    symptoms: list[str] = Field(
        ...,
        min_length=1,
        description="List of symptoms"
    )

    duration: str = Field(
        ...,
        min_length=1,
        max_length=100,
        description="How long the symptoms have been present"
    )

    severity: str = Field(
        ...,
        min_length=1,
        max_length=50,
        description="Severity of symptoms"
    )


class SymptomResponse(BaseModel):
    assessment: str