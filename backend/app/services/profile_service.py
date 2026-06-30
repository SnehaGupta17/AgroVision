import json
from datetime import datetime

from sqlalchemy.orm import Session

from app.models.farmer_profile import FarmerProfile
from app.models.recommendation_history import RecommendationHistory
from app.schemas.profile_schema import FarmerProfileUpdate


SCHEME_RULES = [
    {"state": "Central", "tags": ["Small & Marginal Farmers", "All Landholder Farmers"], "max_land_acres": 5},
    {"state": "Central", "tags": ["All Landholder Farmers", "Dryland Farmers"], "max_land_acres": 999},
    {"state": "Central", "tags": ["Small & Marginal Farmers", "Dryland Farmers"], "max_land_acres": 12.5},
    {"state": "Central", "tags": ["Organic Farmers", "Small & Marginal Farmers"], "max_land_acres": 5},
    {"state": "Central", "tags": ["All Landholder Farmers", "Small & Marginal Farmers"], "max_land_acres": 999},
    {"state": "Central", "tags": ["Women Farmers", "Small & Marginal Farmers", "All Landholder Farmers"], "max_land_acres": 10},
    {"state": "Maharashtra", "tags": ["Small & Marginal Farmers", "All Landholder Farmers"], "max_land_acres": 5},
    {"state": "Haryana", "tags": ["Dryland Farmers", "All Landholder Farmers"], "max_land_acres": 999},
    {"state": "Karnataka", "tags": ["Dryland Farmers", "Small & Marginal Farmers"], "max_land_acres": 12.5},
]


def _deserialize_crops(raw_value):
    try:
        parsed = json.loads(raw_value or "[]")
    except (TypeError, json.JSONDecodeError):
        return []

    if isinstance(parsed, list):
        return [str(crop) for crop in parsed if str(crop).strip()]

    return []


def _serialize_crops(crops):
    return json.dumps([crop.strip() for crop in crops if crop and crop.strip()])


def serialize_profile(profile: FarmerProfile):
    return {
        "id": profile.id,
        "full_name": profile.full_name,
        "mobile_number": profile.mobile_number,
        "email": profile.email,
        "state": profile.state,
        "district": profile.district,
        "village": profile.village,
        "farm_size": profile.farm_size,
        "soil_type": profile.soil_type,
        "water_availability": profile.water_availability,
        "preferred_crops": _deserialize_crops(profile.preferred_crops),
        "profile_photo": profile.profile_photo,
        "created_at": profile.created_at,
        "updated_at": profile.updated_at,
    }


def get_active_profile(db: Session):
    return db.query(FarmerProfile).order_by(FarmerProfile.created_at.asc()).first()


def upsert_active_profile(db: Session, payload: FarmerProfileUpdate):
    profile = get_active_profile(db)
    now = datetime.utcnow()

    values = payload.dict()
    values["preferred_crops"] = _serialize_crops(values["preferred_crops"])

    if profile is None:
        profile = FarmerProfile(**values)
        db.add(profile)
    else:
        for field, value in values.items():
            setattr(profile, field, value)
        profile.updated_at = now

    db.commit()
    db.refresh(profile)

    return profile


def _farmer_type(profile: FarmerProfile):
    return "Small & Marginal Farmers" if profile.farm_size <= 5 else "All Landholder Farmers"


def get_eligible_scheme_count(profile: FarmerProfile):
    farmer_type = _farmer_type(profile)
    is_dryland = profile.water_availability.lower() == "rainfed"
    preferred_crops = [crop.lower() for crop in _deserialize_crops(profile.preferred_crops)]

    eligible_count = 0
    for rule in SCHEME_RULES:
        state_matches = rule["state"] == "Central" or rule["state"].lower() == profile.state.lower()
        land_matches = profile.farm_size <= rule["max_land_acres"]
        tag_matches = farmer_type in rule["tags"] or "All Landholder Farmers" in rule["tags"]
        water_matches = not is_dryland or "Dryland Farmers" in rule["tags"] or tag_matches
        organic_matches = "Organic Farmers" not in rule["tags"] or "organic" in preferred_crops

        if state_matches and land_matches and tag_matches and water_matches and organic_matches:
            eligible_count += 1

    return eligible_count


def get_farm_health_score(profile: FarmerProfile, db: Session):
    profile_fields = [
        profile.full_name,
        profile.mobile_number,
        profile.email,
        profile.state,
        profile.district,
        profile.village,
        profile.farm_size,
        profile.soil_type,
        profile.water_availability,
        profile.preferred_crops,
    ]
    completion_score = round(
        sum(1 for value in profile_fields if value not in (None, "", "[]")) / len(profile_fields) * 70
    )

    confidence_values = [
        history.confidence
        for history in db.query(RecommendationHistory).all()
        if history.confidence is not None
    ]
    confidence_score = round(sum(confidence_values) / len(confidence_values) * 0.3) if confidence_values else 15

    return min(100, completion_score + confidence_score)


def get_profile_stats(db: Session, profile: FarmerProfile):
    recommendations_count = db.query(RecommendationHistory).count()
    latest_recommendation = (
        db.query(RecommendationHistory)
        .order_by(RecommendationHistory.created_at.desc())
        .first()
    )

    return {
        "recommended_crops_generated": recommendations_count,
        "government_schemes_eligible": get_eligible_scheme_count(profile),
        "farm_health_score": get_farm_health_score(profile, db),
        "last_recommendation_date": latest_recommendation.created_at if latest_recommendation else None,
    }
