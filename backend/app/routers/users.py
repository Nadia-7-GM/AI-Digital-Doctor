from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.dependencies import get_current_user
from app.database import get_db
from app.models.user import User
from app.models.user_preferences import UserPreferences
from app.schemas.user import UserResponse
from app.schemas.preferences import (
    ProfileUpdate,
    PreferencesResponse,
    PreferencesUpdate,
)


router = APIRouter()


# =========================================================
# GET CURRENT USER PROFILE
# =========================================================

@router.get("/me", response_model=UserResponse)
def get_current_user_profile(
    current_user: User = Depends(get_current_user),
):
    return current_user


# =========================================================
# UPDATE CURRENT USER PROFILE
# =========================================================

@router.patch("/me")
def update_my_profile(
    profile_data: ProfileUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    full_name = profile_data.full_name.strip()

    if len(full_name) < 2:
        raise HTTPException(
            status_code=400,
            detail="Full name must contain at least 2 characters.",
        )

    # Update basic profile information
    current_user.full_name = full_name
    current_user.date_of_birth = profile_data.date_of_birth
    current_user.gender = profile_data.gender
    current_user.phone = profile_data.phone

    db.commit()
    db.refresh(current_user)

    return {
        "message": "Profile updated successfully.",
        "user": {
            "id": current_user.id,
            "full_name": current_user.full_name,
            "email": current_user.email,
            "date_of_birth": current_user.date_of_birth,
            "gender": current_user.gender,
            "phone": current_user.phone,
            "role": current_user.role,
        },
    }


# =========================================================
# GET CURRENT USER PREFERENCES
# =========================================================

@router.get(
    "/me/preferences",
    response_model=PreferencesResponse,
)
def get_my_preferences(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    preferences = (
        db.query(UserPreferences)
        .filter(
            UserPreferences.user_id == current_user.id
        )
        .first()
    )

    if not preferences:
        preferences = UserPreferences(
            user_id=current_user.id
        )

        db.add(preferences)
        db.commit()
        db.refresh(preferences)

    return preferences


# =========================================================
# UPDATE CURRENT USER PREFERENCES
# =========================================================

@router.patch(
    "/me/preferences",
    response_model=PreferencesResponse,
)
def update_my_preferences(
    preferences_data: PreferencesUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    preferences = (
        db.query(UserPreferences)
        .filter(
            UserPreferences.user_id == current_user.id
        )
        .first()
    )

    if not preferences:
        preferences = UserPreferences(
            user_id=current_user.id
        )

        db.add(preferences)

    preferences.response_style = (
        preferences_data.response_style
    )

    preferences.timezone = (
        preferences_data.timezone
    )

    preferences.language = (
        preferences_data.language
    )

    preferences.chat_history = (
        preferences_data.chat_history
    )

    preferences.medical_records = (
        preferences_data.medical_records
    )

    preferences.medical_consent = (
        preferences_data.medical_consent
    )

    db.commit()
    db.refresh(preferences)

    return preferences