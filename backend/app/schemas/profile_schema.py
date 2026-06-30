from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel, EmailStr, Field


class FarmerProfileBase(BaseModel):
    full_name: str = Field(..., min_length=1)
    mobile_number: str = Field(..., min_length=5, max_length=20)
    email: EmailStr
    state: str = Field(..., min_length=1)
    district: str = Field(..., min_length=1)
    village: str = Field(..., min_length=1)
    farm_size: float = Field(..., ge=0)
    soil_type: str = Field(..., min_length=1)
    water_availability: str = Field(..., min_length=1)
    preferred_crops: List[str] = Field(default_factory=list)
    profile_photo: Optional[str] = None


class FarmerProfileUpdate(FarmerProfileBase):
    pass


class FarmerProfileResponse(FarmerProfileBase):
    id: int
    created_at: datetime
    updated_at: datetime


class FarmerProfileStats(BaseModel):
    recommended_crops_generated: int
    government_schemes_eligible: int
    farm_health_score: int
    last_recommendation_date: Optional[datetime] = None
