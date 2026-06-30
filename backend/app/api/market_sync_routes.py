from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.services.market_sync_service import sync_market_data

router = APIRouter(
    prefix="/market",
    tags=["Market Sync"]
)


@router.post("/sync")
def sync_market(
    db: Session = Depends(get_db)
):

    count = sync_market_data(db)

    return {
        "message": "Market data synced",
        "records_inserted": count
    }