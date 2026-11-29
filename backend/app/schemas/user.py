import re

from pydantic import BaseModel, EmailStr, field_validator


class UserCreate(BaseModel):
    full_name: str
    email: EmailStr
    password: str

    @field_validator("password")
    @classmethod
    def validate_password(cls, password: str):

        if len(password) < 8:
            raise ValueError(
                "Password must contain at least 8 characters."
            )

        if not re.search(r"[A-Z]", password):
            raise ValueError(
                "Password must contain an uppercase letter."
            )

        if not re.search(r"[a-z]", password):
            raise ValueError(
                "Password must contain a lowercase letter."
            )

        if not re.search(r"\d", password):
            raise ValueError(
                "Password must contain a number."
            )

        if not re.search(
            r'[!@#$%^&*(),.?":{}|<>]',
            password
        ):
            raise ValueError(
                "Password must contain a special character."
            )

        return password


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: int
    full_name: str
    email: EmailStr
    date_of_birth: str | None = None
    gender: str | None = None
    phone: str | None = None
    role: str

    model_config = {
        "from_attributes": True
    }