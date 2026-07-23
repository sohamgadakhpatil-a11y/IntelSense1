from sqlalchemy.orm import Session
from app.predictor import predict_sentiment
from app.database.models import Prediction
from sqlalchemy import func
def analyze_text(db: Session, text: str):
    result = predict_sentiment(text)

    prediction = Prediction(
        text=text,
        sentiment=result["sentiment"],
        confidence=result["confidence"]
    )

    db.add(prediction)
    db.commit()
    db.refresh(prediction)

    return prediction
def get_all_predictions(db: Session):
    return (
        db.query(Prediction)
        .order_by(Prediction.created_at.desc())
        .all()
    )
def get_prediction_by_id(db: Session, prediction_id: int):
    return (
        db.query(Prediction)
        .filter(Prediction.id == prediction_id)
        .first()
    )
def delete_prediction(db: Session, prediction_id: int):
    prediction = (
        db.query(Prediction)
        .filter(Prediction.id == prediction_id)
        .first()
    )

    if prediction is None:
        return None

    db.delete(prediction)
    db.commit()

    return prediction
def delete_all_predictions(db: Session):
    deleted_count = db.query(Prediction).count()

    db.query(Prediction).delete()
    db.commit()

    return deleted_count
def get_analytics(db: Session):

    total = db.query(Prediction).count()

    positive = db.query(Prediction).filter(
        Prediction.sentiment == "Positive"
    ).count()

    negative = db.query(Prediction).filter(
        Prediction.sentiment == "Negative"
    ).count()

    neutral = db.query(Prediction).filter(
        Prediction.sentiment == "Neutral"
    ).count()

    avg_confidence = db.query(
        func.avg(Prediction.confidence)
    ).scalar()

    if avg_confidence is None:
        avg_confidence = 0

    if total == 0:
        return {
            "total_predictions": 0,
            "positive": 0,
            "negative": 0,
            "neutral": 0,
            "positive_percentage": 0,
            "negative_percentage": 0,
            "neutral_percentage": 0,
            "average_confidence": 0
        }

    return {
        "total_predictions": total,
        "positive": positive,
        "negative": negative,
        "neutral": neutral,
        "positive_percentage": round((positive / total) * 100, 2),
        "negative_percentage": round((negative / total) * 100, 2),
        "neutral_percentage": round((neutral / total) * 100, 2),
        "average_confidence": round(avg_confidence, 2)
    }