from typing import Literal

from pydantic import BaseModel, Field


class ChatMessage(BaseModel):
    message: str = Field(
        ...,
        min_length=1,
        max_length=4000
    )


class ConversationMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(
        ...,
        min_length=1,
        max_length=4000
    )


class ChatRequest(BaseModel):
    message: str = Field(
        ...,
        min_length=1,
        max_length=4000
    )

    conversation: list[ConversationMessage] = Field(
        default_factory=list
    )


class ChatResponse(BaseModel):
    response: str