import os

from dotenv import load_dotenv
from openai import OpenAI


load_dotenv()


api_key = os.getenv("OPENAI_API_KEY")

if not api_key:
    raise RuntimeError(
        "OPENAI_API_KEY is not configured."
    )


client = OpenAI(api_key=api_key)


SYSTEM_PROMPT = """
You are AI Digital Doctor, an AI health assistant.

Provide general health information and symptom guidance.

Rules:
1. Do not provide a definitive medical diagnosis.
2. Do not prescribe prescription medicines.
3. Ask relevant follow-up questions when needed.
4. Explain possible causes carefully.
5. If symptoms may indicate an emergency, advise the patient
   to seek urgent medical care immediately.
6. Use simple language.
7. Give practical and safe next steps.
8. Encourage consultation with a qualified healthcare professional.
9. Never claim to replace a real doctor.
"""


# ==========================================
# AI CHAT
# ==========================================

def generate_chat_response(
    message: str,
    conversation: list | None = None,
) -> str:

    messages = []

    if conversation:
        messages.extend(conversation)

    messages.append(
        {
            "role": "user",
            "content": message,
        }
    )

    response = client.responses.create(
        model="gpt-5",
        instructions=SYSTEM_PROMPT,
        input=messages,
    )

    return response.output_text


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
The patient is using an AI health assistant.

Symptoms:
{symptoms_text}

Duration:
{duration}

Severity:
{severity}

Provide a cautious symptom assessment.

Do NOT provide a definitive medical diagnosis.

Please explain:

1. Possible general causes that may be associated with
   these symptoms.

2. What the patient should monitor.

3. Safe next steps they can take.

4. When they should consult a qualified doctor.

5. Whether urgent medical attention may be necessary.

Use simple, clear language.

Do not prescribe prescription medicines.
"""

    response = client.responses.create(
        model="gpt-5",
        instructions=SYSTEM_PROMPT,
        input=prompt,
    )

    return response.output_text