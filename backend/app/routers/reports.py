from fastapi import APIRouter

router = APIRouter()


@router.get("/health")
def reports_health():
    return {
        "status": "Reports service is running"
    }


@router.get("/")
def get_reports():
    return {
        "reports": [],
        "message": "No medical reports available yet."
    }