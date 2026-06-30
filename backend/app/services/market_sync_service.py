from sqlalchemy.orm import Session

from app.models.market_price import MarketPrice
from app.services.market_service import get_market_data, get_fallback_data


def sync_market_data(db: Session):

    records = get_market_data(limit=100)

    if not records:
        existing_count = db.query(MarketPrice).count()
        if existing_count == 0:
            print("Mandi API timed out/failed and local DB is empty. Seeding DB with fallback records...")
            records = get_fallback_data()
        else:
            return 0

    inserted = 0

    for record in records:

        item = MarketPrice(
            state=record.get("state"),
            district=record.get("district"),
            market=record.get("market"),
            commodity=record.get("commodity"),
            arrival_date=record.get("arrival_date"),
            min_price=float(record.get("min_price", 0) or 0),
            max_price=float(record.get("max_price", 0) or 0),
            modal_price=float(record.get("modal_price", 0) or 0)
        )

        db.add(item)
        inserted += 1

    db.commit()

    return inserted