
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field

from data import portfolio_data

app = FastAPI(
    title="Nireekshna Portfolio API",
    description="Full Stack Developer Portfolio Backend",
    version="1.0.0"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Contact Request Model
class ContactMessage(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    message: str = Field(min_length=5, max_length=2000)


# Home API
@app.get("/")
def home():
    return {
        "status": "success",
        "message": "Nireekshna Portfolio API is running"
    }


# Health Check
@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "backend": "FastAPI"
    }


# About API
@app.get("/api/about")
def get_about():
    return portfolio_data["about"]


# Skills API
@app.get("/api/skills")
def get_skills():
    return portfolio_data["skills"]


# Experience API
@app.get("/api/experience")
def get_experience():
    return portfolio_data["experience"]


# Projects API
@app.get("/api/projects")
def get_projects():
    return portfolio_data["projects"]


# Education API
@app.get("/api/education")
def get_education():
    return portfolio_data["education"]


# Contact Information API
@app.get("/api/contact")
def get_contact():
    return portfolio_data["contact"]


# Contact Form API
@app.post("/api/contact")
def submit_contact(contact: ContactMessage):

    # Temporary API response.
    # Email/database integration will be added later.

    return {
        "status": "success",
        "message": "Your contact message was received successfully!",
        "data": {
            "name": contact.name,
            "email": contact.email
        }
    }
