from sqlalchemy import Column,String,Float,DateTime,ForeignKey
from app.database.database import Base
from datetime import datetime
import uuid

class Recommendation(Base):
    __tablename__ = "recommendations"

    id = Column(
        String,
        primary_key=True,
        default=lambda: str(uuid.uuid4())
    )

    analysis_id = Column(
        String,
        ForeignKey("analyses.id")
    )

    crop_name = Column(String)

    suitability_score = Column(Float)

    expected_profit = Column(Float)

    risk_level = Column(String)

    action_plan = Column(String)

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )