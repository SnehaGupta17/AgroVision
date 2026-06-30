from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.dependencies import get_db
from app.services.recommendation_history_service import (
    delete_recommendation_history,
    get_recommendation_history_by_id,
    get_latest_recommendation_history,
    list_recommendation_history,
    serialize_recommendation_history,
)

router = APIRouter(
    prefix="/history",
    tags=["Recommendation History"]
)


@router.get("/")
def get_recommendation_history(
    db: Session = Depends(get_db)
):
    history_rows = list_recommendation_history(db)

    return [
        serialize_recommendation_history(history)
        for history in history_rows
    ]


@router.get("/latest")
def get_latest_recommendation_history_item(
    db: Session = Depends(get_db)
):
    history = get_latest_recommendation_history(db)

    if history is None:
        raise HTTPException(
            status_code=404,
            detail="No recommendations generated yet."
        )

    return serialize_recommendation_history(history)


@router.get("/{history_id}")
def get_recommendation_history_item(
    history_id: int,
    db: Session = Depends(get_db)
):
    history = get_recommendation_history_by_id(db, history_id)

    if history is None:
        raise HTTPException(
            status_code=404,
            detail="Recommendation history not found"
        )

    return serialize_recommendation_history(history)


@router.delete("/{history_id}")
def delete_recommendation_history_item(
    history_id: int,
    db: Session = Depends(get_db)
):
    history = get_recommendation_history_by_id(db, history_id)

    if history is None:
        raise HTTPException(
            status_code=404,
            detail="Recommendation history not found"
        )

    delete_recommendation_history(db, history)

    return {
        "message": "Recommendation history deleted successfully",
        "id": history_id
    }
