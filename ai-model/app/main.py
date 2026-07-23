from fastapi import FastAPI

from app.database.database import Base, engine
from app.database import models

# Import routers
from app.routers.prediction import router as prediction_router

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Sentiment Analysis API",
    description="AI Powered Customer Sentiment Analysis using FastAPI, Hugging Face and MySQL",
    version="1.0.0"
)

# Home Endpoint
@app.get("/")
def home():
    return {
        "message": "AI Sentiment Analysis API is running successfully."
    }

# Register Router
app.include_router(
    prediction_router,
    prefix="/api",
    tags=["Prediction"]
)