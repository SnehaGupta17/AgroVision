from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.dependencies import get_db
from app.schemas.profile_schema import (
    FarmerProfileResponse,
    FarmerProfileStats,
    FarmerProfileUpdate,
)
from app.services.profile_service import (
    get_active_profile,
    get_profile_stats,
    serialize_profile,
    upsert_active_profile,
)

router = APIRouter(prefix="/profile", tags=["Profile"])


@router.get("", response_model=FarmerProfileResponse)
def get_profile(db: Session = Depends(get_db)):
    profile = get_active_profile(db)

    if profile is None:
        raise HTTPException(status_code=404, detail="Farmer profile not found")

    return serialize_profile(profile)


@router.put("", response_model=FarmerProfileResponse)
def update_profile(
    payload: FarmerProfileUpdate,
    db: Session = Depends(get_db)
):
    profile = upsert_active_profile(db, payload)
    return serialize_profile(profile)


@router.get("/stats", response_model=FarmerProfileStats)
def get_profile_statistics(db: Session = Depends(get_db)):
    profile = get_active_profile(db)

    if profile is None:
        raise HTTPException(status_code=404, detail="Farmer profile not found")

    return get_profile_stats(db, profile)
