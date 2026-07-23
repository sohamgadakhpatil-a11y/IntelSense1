from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database.database import get_db
from app.database.schemas import PredictionRequest, PredictionResponse
from app.services.prediction_service import analyze_text
from app.database.database import get_db
from app.database.schemas import (
    PredictionRequest,
    PredictionResponse,
    PredictionHistory,
    AnalyticsResponse

)

from app.services.prediction_service import (
    analyze_text,
    get_all_predictions
)
from app.services.prediction_service import (
    analyze_text,
    get_all_predictions,
    get_prediction_by_id
)
from fastapi import HTTPException
from app.services.prediction_service import (
    analyze_text,
    get_all_predictions,
    get_prediction_by_id,
    delete_prediction
)
from app.services.prediction_service import (
    analyze_text,
    get_all_predictions,
    get_prediction_by_id,
    delete_prediction,
    delete_all_predictions,
    get_analytics
)

router = APIRouter()


@router.post("/predict", response_model=PredictionResponse)
def predict(request: PredictionRequest, db: Session = Depends(get_db)):

    prediction = analyze_text(db, request.text)

    return PredictionResponse(
        sentiment=prediction.sentiment,
        confidence=prediction.confidence
    )
@router.get(
    "/history",
    response_model=list[PredictionHistory]
)
def history(db: Session = Depends(get_db)):
    return get_all_predictions(db)
@router.get(
    "/history/{prediction_id}",
    response_model=PredictionHistory
)
def history_by_id(
    prediction_id: int,
    db: Session = Depends(get_db)
):
    prediction = get_prediction_by_id(db, prediction_id)

    if prediction is None:
        raise HTTPException(
            status_code=404,
            detail="Prediction not found"
        )

    return prediction
@router.delete("/history/{prediction_id}")
def delete_prediction_api(
    prediction_id: int,
    db: Session = Depends(get_db)
):
    prediction = delete_prediction(db, prediction_id)

    if prediction is None:
        raise HTTPException(
            status_code=404,
            detail="Prediction not found"
        )

    return {
        "message": "Prediction deleted successfully"
    }
@router.delete("/history")
def delete_all_predictions_api(
    db: Session = Depends(get_db)
):

    deleted_count = delete_all_predictions(db)

    return {
        "success": True,
        "message": f"{deleted_count} predictions deleted successfully.",
        "deleted_records": deleted_count
    }
@router.get(
    "/analytics",
    response_model=AnalyticsResponse
)
def analytics(
    db: Session = Depends(get_db)
):
    return get_analytics(db)