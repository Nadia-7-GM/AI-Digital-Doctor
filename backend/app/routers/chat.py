# from fastapi import APIRouter, HTTPException

# from app.schemas.chat import ChatRequest, ChatResponse
# from app.services.ai_service import generate_chat_response


# router = APIRouter()


# @router.get("/health")
# def chat_health():
#     return {
#         "status": "AI Chat service is running"
#     }


# @router.post("/", response_model=ChatResponse)
# def chat(request: ChatRequest):

#     try:
#         conversation = [
#             {
#                 "role": item.role,
#                 "content": item.content,
#             }
#             for item in request.conversation
#         ]

#         response = generate_chat_response(
#             message=request.message,
#             conversation=conversation,
#         )

#         return ChatResponse(
#             response=response
#         )

#     except Exception as e:
#         raise HTTPException(
#             status_code=500,
#             detail=f"AI service error: {str(e)}"
#         )

from fastapi import APIRouter, HTTPException

from app.schemas.chat import ChatRequest, ChatResponse
from app.services.ai_service import generate_chat_response


router = APIRouter()


@router.get("/health")
def chat_health():
    return {
        "status": "AI Chat service is running"
    }


@router.post("/", response_model=ChatResponse)
def chat(request: ChatRequest):
    try:
        conversation = [
            {
                "role": item.role,
                "content": item.content,
            }
            for item in request.conversation
        ]

        response = generate_chat_response(
            message=request.message,
            conversation=conversation,
        )

        return ChatResponse(
            response=response
        )

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"AI service error: {str(e)}"
        )