# from sqlalchemy.orm import Session
# from fastapi import HTTPException, status

# from app.models.user import User
# from app.schemas.user import UserCreate, UserLogin
# from app.core.security import (
#     hash_password,
#     verify_password,
#     create_access_token,
# )


# def get_user_by_email(db: Session, email: str):
#     """
#     Return a user if the email exists.
#     """
#     return db.query(User).filter(User.email == email).first()


# def register_user(db: Session, user_data: UserCreate):

#     # Check if email already exists
#     existing_user = get_user_by_email(db, user_data.email)

#     if existing_user:
#         raise HTTPException(
#             status_code=status.HTTP_400_BAD_REQUEST,
#             detail="This email is already registered. Please use another email.",
#         )

#     # Create new user
#     hashed_password = hash_password(user_data.password)

#     new_user = User(
#         full_name=user_data.full_name,
#         email=user_data.email,
#         password=hashed_password,
#         role=user_data.role,
#     )

#     db.add(new_user)
#     db.commit()
#     db.refresh(new_user)

#     return new_user