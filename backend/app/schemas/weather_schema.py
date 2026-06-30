from pydantic import BaseModel

class WeatherRequest(BaseModel):
    district: str
    state: str