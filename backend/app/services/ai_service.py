
import os

from dotenv import load_dotenv
from groq import Groq


# ==========================================
# ENVIRONMENT CONFIGURATION
# ==========================================

load_dotenv()

api_key = os.getenv("GROQ_API_KEY")

if not api_key:
    raise RuntimeError(
        "GROQ_API_KEY is not configured in backend/.env"
    )

client = Groq(api_key=api_key)

# Use a currently supported Groq production model.
MODEL_NAME = "openai/gpt-oss-120b"


# ==========================================
# MEDICAL SYSTEM PROMPT
# ==========================================

SYSTEM_PROMPT = """
You are AI Digital Doctor, an AI health assistant.

Your purpose is to provide general health information
and safe symptom guidance.

MEDICAL SAFETY RULES:

1. Never provide a definitive medical diagnosis.
2. Never prescribe prescription medicines.
3. Do not recommend changing prescribed medication.
4. Ask relevant follow-up questions when necessary.
5. Explain possible causes carefully without creating panic.
6. If symptoms suggest a medical emergency, advise
   immediate emergency medical attention.
7. Use simple, understandable language.
8. Provide practical and safe next steps.
9. Encourage consultation with qualified healthcare professionals.
10. Never claim to replace a real doctor.
11. Do not pretend to have examined the patient.
12. Clearly communicate uncertainty when appropriate.

Respond professionally, empathetically and concisely.
"""


# ==========================================
# GROQ RESPONSE HELPER
# ==========================================

def get_ai_response(messages: list) -> str:

    response = client.chat.completions.create(
        model=MODEL_NAME,
        messages=messages,
    )

    answer = response.choices[0].message.content

    if not answer:
        raise RuntimeError("AI returned an empty response.")

    return answer.strip()


# ==========================================
# AI CHAT
# ==========================================

def generate_chat_response(
    message: str,
    conversation: list | None = None,
) -> str:

    messages = [
        {
            "role": "system",
            "content": SYSTEM_PROMPT,
        }
    ]

    if conversation:
        messages.extend(conversation)

    messages.append(
        {
            "role": "user",
            "content": message,
        }
    )

    return get_ai_response(messages)


# ==========================================
# SYMPTOM ANALYSIS
# ==========================================

def analyze_symptoms(
    symptoms: list[str],
    duration: str,
    severity: str,
) -> str:

    symptoms_text = ", ".join(symptoms)

    prompt = f"""
The patient is using AI Digital Doctor.

Patient Symptoms:
{symptoms_text}

Duration:
{duration}

Severity:
{severity}

Provide a cautious general symptom assessment.

Please explain:

1. Possible general causes associated with these symptoms.
2. What the patient should monitor.
3. Safe next steps.
4. When the patient should consult a qualified doctor.
5. Whether urgent medical attention may be necessary.

Do not provide a definitive medical diagnosis.
Do not prescribe prescription medicines.
Use simple and clear language.
"""

    messages = [
        {
            "role": "system",
            "content": SYSTEM_PROMPT,
        },
        {
            "role": "user",
            "content": prompt,
        },
    ]

    return get_ai_response(messages)
