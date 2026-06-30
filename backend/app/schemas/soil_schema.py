from pydantic import BaseModel, Field


class SoilAnalysisRequest(BaseModel):
    N: float = Field(..., ge=0)
    P: float = Field(..., ge=0)
    K: float = Field(..., ge=0)
    temperature: float
    humidity: float = Field(..., ge=0, le=100)
    ph: float = Field(..., ge=0, le=14)
    rainfall: float = Field(..., ge=0)


class SoilCardExtractionRequest(BaseModel):
    image_base64: str = Field(..., min_length=1)
    mime_type: str = Field(default="image/jpeg", pattern=r"^image/(jpeg|jpg|png|webp)$")


class SoilCardAnalysisRequest(SoilCardExtractionRequest):
    temperature: float = 28
    humidity: float = Field(default=65, ge=0, le=100)
    rainfall: float = Field(default=80, ge=0)
