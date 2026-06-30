from sqlalchemy import Column,String,Integer,DateTime,ForeignKey
from app.database.database import Base
from datetime import datetime
import uuid

class Analysis(Base):
    __tablename__ = "analyses"

    id = Column(
        String,
        primary_key=True,
        default=lambda: str(uuid.uuid4())
    )

    farm_id = Column(
        String,
        ForeignKey("farms.id")
    )

    weather_score = Column(Integer)

    market_score = Column(Integer)

    sustainability_score = Column(Integer)

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )