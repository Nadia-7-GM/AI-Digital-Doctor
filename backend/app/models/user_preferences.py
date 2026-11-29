from sqlalchemy import (
    Column,
    Integer,
    String,
    Boolean,
    ForeignKey,
)
from sqlalchemy.orm import relationship

from app.database import Base


class UserPreferences(Base):
    __tablename__ = "user_preferences"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        unique=True,
        nullable=False,
        index=True,
    )

    response_style = Column(
        String(50),
        nullable=False,
        default="Default",
        server_default="Default",
    )

    timezone = Column(
        String(100),
        nullable=False,
        default="UTC",
        server_default="UTC",
    )

    language = Column(
        String(50),
        nullable=False,
        default="English",
        server_default="English",
    )

    chat_history = Column(
        Boolean,
        nullable=False,
        default=True,
        server_default="true",
    )

    medical_records = Column(
        Boolean,
        nullable=False,
        default=True,
        server_default="true",
    )

    medical_consent = Column(
        Boolean,
        nullable=False,
        default=False,
        server_default="false",
    )

    user = relationship(
        "User",
        backref="preferences",
        uselist=False,
    )