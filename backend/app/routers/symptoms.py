from fastapi import APIRouter, HTTPException

from app.schemas.symptoms import (
    SymptomRequest,
    SymptomResponse,
)

from app.services.ai_service import analyze_symptoms


router = APIRouter()


@router.get("/health")
def symptoms_health():
    return {
        "status": "Symptom Checker is running"
    }


@router.post("/analyze", response_model=SymptomResponse)
def analyze(request: SymptomRequest):

    try:

        assessment = analyze_symptoms(
            symptoms=request.symptoms,
            duration=request.duration,
            severity=request.severity,
        )

        return SymptomResponse(
            assessment=assessment
        )

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=f"Symptom analysis error: {str(e)}"
        )