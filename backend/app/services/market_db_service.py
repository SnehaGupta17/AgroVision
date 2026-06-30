from sqlalchemy.orm import Session

from app.models.market_price import MarketPrice


def get_market_data_from_database(db: Session):

    rows = db.query(MarketPrice).all()

    market_data = []

    for row in rows:

        market_data.append({
            "state": row.state,
            "district": row.district,
            "market": row.market,
            "commodity": row.commodity,
            "arrival_date": row.arrival_date,
            "min_price": row.min_price,
            "max_price": row.max_price,
            "modal_price": row.modal_price
        })

    return market_data