from typing import Optional

from pydantic import BaseModel


class RecommendationRequest(BaseModel):

    state: str
    district: str

    farm_size: float

    soil_type: str

    water_availability: str

    soil_card_data: Optional[dict] = None
