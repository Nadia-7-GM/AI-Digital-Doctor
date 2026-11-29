from fastapi import APIRouter, HTTPException

router = APIRouter()


@router.get("/health")
def prediction_health():
    return {
        "status": "Prediction service is running"
    }


@router.post("/predict")
def predict_disease(data: dict):
    try:
        symptoms = data.get("symptoms", [])

        if not symptoms:
            raise HTTPException(
                status_code=400,
                detail="Please provide at least one symptom."
            )

        # Temporary prediction logic.
        # Later this will be replaced with the trained ML model.
        return {
            "prediction": "Further medical evaluation recommended",
            "symptoms": symptoms,
            "message": (
                "This result is for informational purposes only "
                "and is not a medical diagnosis."
            )
        }

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Prediction error: {str(e)}"
        )