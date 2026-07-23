from transformers import pipeline
from app.config import MODEL_NAME

classifier = pipeline(
    "sentiment-analysis",
    model=MODEL_NAME
)