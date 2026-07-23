from datetime import datetime
from pydantic import BaseModel


class PredictionRequest(BaseModel):
    text: str


class PredictionResponse(BaseModel):
    sentiment: str
    confidence: float


class PredictionHistory(BaseModel):
    id: int
    text: str
    sentiment: str
    confidence: float
    created_at: datetime


    class Config:
        from_attributes = True
class AnalyticsResponse(BaseModel):
    total_predictions: int
    positive: int
    negative: int
    neutral: int
    positive_percentage: float
    negative_percentage: float
    neutral_percentage: float
    average_confidence: float
