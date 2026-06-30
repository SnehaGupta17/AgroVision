from datetime import datetime, timedelta

from app.models.market_price import MarketPrice


def is_market_data_fresh(db):

    latest = (
        db.query(MarketPrice)
        .order_by(MarketPrice.created_at.desc())
        .first()
    )

    if not latest:
        return False

    age = datetime.utcnow() - latest.created_at

    return age < timedelta(hours=6)


def get_latest_market_data(db, limit=20):

    return (
        db.query(MarketPrice)
        .order_by(MarketPrice.id.desc())
        .limit(limit)
        .all()
    )