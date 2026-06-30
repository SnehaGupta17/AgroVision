from sqlalchemy import Column, Integer, String, Float, DateTime
from datetime import datetime

from app.database.database import Base


class MarketPrice(Base):
    __tablename__ = "market_prices"

    id = Column(Integer, primary_key=True, index=True)

    state = Column(String)
    district = Column(String)
    market = Column(String)

    commodity = Column(String)

    arrival_date = Column(String)

    min_price = Column(Float)
    max_price = Column(Float)
    modal_price = Column(Float)

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )