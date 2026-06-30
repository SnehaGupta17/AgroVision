from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.dependencies import get_db
from app.models.farm import Farm
from app.schemas.farm_schema import FarmCreate

router = APIRouter(prefix="/farms", tags=["Farms"])


@router.post("/")
def create_farm(
    farm: FarmCreate,
    db: Session = Depends(get_db)
):
    new_farm = Farm(
        user_id=farm.user_id,
        location=farm.location,
        land_size=farm.land_size,
        soil_type=farm.soil_type,
        water_availability=farm.water_availability,
        budget=farm.budget
    )

    db.add(new_farm)
    db.commit()
    db.refresh(new_farm)

    return new_farm


@router.get("/")
def get_farms(
    db: Session = Depends(get_db)
):
    return db.query(Farm).all()