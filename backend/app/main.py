from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import (
    auth,
    users,
    chat,
    symptoms,
    prediction,
    reports,
    doctor,
    admin,
      appointments,
    consultations,
)

from app.database import Base, engine
from app.models.user import User
from app.models.user_preferences import UserPreferences
from app.models.doctor import Doctor
from app.models.appointment import Appointment
from app.models.consultation import Consultation


from app.models.doctor_application import (
    DoctorApplication,
    DoctorApplicationQualification,
    DoctorApplicationDocument,
)

from app.routers import doctor_applications

# Create database tables
Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="AI Digital Doctor API",
    version="1.0.0",
    description="Backend API for AI Digital Doctor"
)


# =========================
# CORS
# =========================

origins = [
     "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://10.182.127.130:3000",
]


app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =========================
# Routers
# =========================

app.include_router(
    auth.router,
    prefix="/auth",
    tags=["Authentication"],
)

app.include_router(
    users.router,
    prefix="/users",
    tags=["Users"],
)

app.include_router(
    chat.router,
    prefix="/chat",
    tags=["AI Chat"],
)

app.include_router(
    symptoms.router,
    prefix="/symptoms",
    tags=["Symptoms"],
)

app.include_router(
    prediction.router,
    prefix="/prediction",
    tags=["Prediction"],
)

app.include_router(
    reports.router,
    prefix="/reports",
    tags=["Reports"],
)
app.include_router(
    doctor.router,
    prefix="/doctor",
    tags=["Doctor"],
)
app.include_router(
    admin.router,
    prefix="/admin",
    tags=["Admin"],
)
app.include_router(
    appointments.router,
    prefix="/appointments",
    tags=["Appointments"],
)

app.include_router(
    consultations.router,
    prefix="/consultations",
    tags=["Consultations"],
)

app.include_router(
    doctor_applications.router,
    prefix="/doctor",
    tags=["Doctor Applications"],
)

app.include_router(
    doctor_applications.admin_router,
    prefix="/admin",
    tags=["Doctor Application Reviews"],
)


# =========================
# Root
# =========================

@app.get("/")
def root():
    return {
        "message": "Welcome to AI Digital Doctor API 🚑",
        "status": "Running",
    }


# =========================
# Health Check
# =========================

@app.get("/api/health")
def health():
    return {
        "status": "Healthy",
        "version": "1.0.0",
    }