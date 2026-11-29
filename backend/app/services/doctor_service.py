from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.models.user import User


def get_all_patients(db: Session):

    return (
        db.query(User)
        .filter(func.lower(User.role) == "patient")
        .order_by(User.id.desc())
        .all()
    )


def get_patient_by_id(
    db: Session,
    patient_id: int,
):

    patient = (
        db.query(User)
        .filter(
            User.id == patient_id,
            func.lower(User.role) == "patient",
        )
        .first()
    )

    if not patient:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Patient not found.",
        )

    return patient