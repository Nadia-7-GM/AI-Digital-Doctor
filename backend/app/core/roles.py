from fastapi import Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.models.doctor import Doctor
from app.core.auth import get_current_user


def get_approved_doctor(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> Doctor:

    # -----------------------------------------------------
    # Check user role
    # -----------------------------------------------------

    if current_user.role.lower() != "doctor":
        raise HTTPException(
            status_code=403,
            detail="Doctor access required."
        )

    # -----------------------------------------------------
    # Find doctor profile
    # -----------------------------------------------------

    doctor = (
        db.query(Doctor)
        .filter(Doctor.user_id == current_user.id)
        .first()
    )

    if not doctor:
        raise HTTPException(
            status_code=403,
            detail="Doctor profile not found."
        )

    # -----------------------------------------------------
    # Check admin verification
    # -----------------------------------------------------

    if doctor.verification_status != "approved":
        raise HTTPException(
            status_code=403,
            detail="Your doctor account is awaiting admin verification."
        )

    return doctor

    # =========================================================
# ADMIN GUARD
# =========================================================

def get_admin_user(
    current_user: User = Depends(get_current_user),
) -> User:

    if current_user.role.lower() != "admin":
        raise HTTPException(
            status_code=403,
            detail="Admin access required."
        )

    return current_user