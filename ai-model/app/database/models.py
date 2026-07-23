from sqlalchemy import Column, Integer, String, Float, DateTime, Text
from datetime import datetime

from app.database.database import Base


class Prediction(Base):
    __tablename__ = "predictions"

    id = Column(Integer, primary_key=True, index=True)

    text = Column(Text, nullable=False)

    sentiment = Column(String(20), nullable=False)

    confidence = Column(Float, nullable=False)

    created_at = Column(DateTime, default=datetime.utcnow)