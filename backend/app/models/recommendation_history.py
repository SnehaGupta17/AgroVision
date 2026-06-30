from datetime import datetime

from sqlalchemy import Column, DateTime, Float, Integer, String, Text

from app.database.database import Base


class RecommendationHistory(Base):
    __tablename__ = "recommendation_history"

    id = Column(Integer, primary_key=True, index=True)

    state = Column(String, nullable=False)

    district = Column(String, nullable=False)

    farm_size = Column(Float, nullable=False)

    soil_type = Column(String, nullable=False)

    water_availability = Column(String, nullable=False)

    recommended_crop = Column(String)

    confidence = Column(Float)

    recommendation_json = Column(Text, nullable=False)

    created_at = Column(
        DateTime,
        default=datetime.utcnow,
        nullable=False
    )
