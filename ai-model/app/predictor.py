from app.model_loader import classifier

LABEL_MAP = {
    "POSITIVE": "Positive",
    "NEGATIVE": "Negative"
}

def predict_sentiment(text: str):
    result = classifier(text)[0]

    return {
        "sentiment": LABEL_MAP.get(result["label"], result["label"]),
        "confidence": round(float(result["score"]) * 100, 2)
    }