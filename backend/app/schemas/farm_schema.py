from pydantic import BaseModel

class FarmCreate(BaseModel):
    user_id: str
    location: str
    land_size: float
    soil_type: str
    water_availability: str
    budget: float