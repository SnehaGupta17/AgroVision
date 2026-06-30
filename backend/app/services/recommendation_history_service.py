import json

from sqlalchemy.orm import Session

from app.models.recommendation_history import RecommendationHistory


def _extract_top_recommendation(recommendation_data: dict):
    recommended_crops = recommendation_data.get("recommended_crops")

    if not isinstance(recommended_crops, list) or not recommended_crops:
        return None, None

    top_crop = recommended_crops[0]

    if not isinstance(top_crop, dict):
        return None, None

    crop_name = top_crop.get("crop") or top_crop.get("name")
    confidence = top_crop.get("confidence")
    expected_profitability = (
        top_crop.get("expected_profitability")
        or top_crop.get("profitability")
    )

    try:
        confidence = float(confidence) if confidence is not None else None
    except (TypeError, ValueError):
        confidence = None

    return crop_name, confidence, expected_profitability


def _parse_recommendation_json(raw_value: str):
    try:
        return json.loads(raw_value)
    except (TypeError, json.JSONDecodeError):
        return raw_value


def _get_recommendation_payload(history: RecommendationHistory):
    payload = _parse_recommendation_json(history.recommendation_json)

    if isinstance(payload, dict):
        return payload

    return {}


def serialize_recommendation_history(history: RecommendationHistory):
    recommendation_payload = _get_recommendation_payload(history)
    _, _, expected_profitability = _extract_top_recommendation(
        recommendation_payload
    )

    return {
        "id": history.id,
        "state": history.state,
        "district": history.district,
        "farm_size": history.farm_size,
        "soil_type": history.soil_type,
        "water_availability": history.water_availability,
        "recommended_crop": history.recommended_crop,
        "confidence": history.confidence,
        "expected_profitability": expected_profitability,
        "recommendation": recommendation_payload,
        "created_at": history.created_at
    }


def save_recommendation_history(
    db: Session,
    request_data,
    recommendation_data: dict
):
    recommended_crop, confidence, _ = _extract_top_recommendation(
        recommendation_data
    )

    history = RecommendationHistory(
        state=request_data.state,
        district=request_data.district,
        farm_size=request_data.farm_size,
        soil_type=request_data.soil_type,
        water_availability=request_data.water_availability,
        recommended_crop=recommended_crop,
        confidence=confidence,
        recommendation_json=json.dumps(recommendation_data)
    )

    db.add(history)
    db.commit()
    db.refresh(history)

    return history


def list_recommendation_history(db: Session):
    return (
        db.query(RecommendationHistory)
        .order_by(RecommendationHistory.created_at.desc())
        .all()
    )


def get_latest_recommendation_history(db: Session):
    return (
        db.query(RecommendationHistory)
        .order_by(RecommendationHistory.created_at.desc())
        .first()
    )


def get_recommendation_history_by_id(
    db: Session,
    history_id: int
):
    return (
        db.query(RecommendationHistory)
        .filter(RecommendationHistory.id == history_id)
        .first()
    )


def delete_recommendation_history(
    db: Session,
    history: RecommendationHistory
):
    db.delete(history)
    db.commit()
