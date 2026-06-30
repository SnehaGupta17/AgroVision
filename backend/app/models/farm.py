from sqlalchemy import Column,String,DateTime,Float,ForeignKey
from app.database.database import Base
import uuid
from datetime import datetime

class Farm(Base):
    __tablename__ = "farms"

    id = Column(
        String,
        primary_key=True,
        default=lambda: str(uuid.uuid4())
    )

    user_id = Column(
        String,
        ForeignKey("users.id")
    )

    location = Column(String)

    land_size = Column(Float)

    soil_type = Column(String)

    water_availability = Column(String)

    budget = Column(Float)

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )