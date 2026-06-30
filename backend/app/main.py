from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import inspect, text

from app.database.database import Base, engine

from app.api.user_routes import router as user_router
from app.api.farm_routes import router as farm_router
from app.api.weather_routes import router as weather_router
from app.api.market_routes import router as market_router
from app.api.market_sync_routes import router as market_sync_router
from app.api.sustainability_routes import router as sustainability_router
from app.api.recommendation_routes import router as recommendation_router
from app.api.recommendation_history_routes import router as recommendation_history_router
from app.api.profile_routes import router as profile_router
from app.api.soil_routes import router as soil_router

# Import all models
from app.models.user import User
from app.models.farm import Farm
from app.models.market_price import MarketPrice
from app.models.analysis import Analysis
from app.models.recommendation import Recommendation
from app.models.recommendation_history import RecommendationHistory
from app.models.farmer_profile import FarmerProfile

Base.metadata.create_all(bind=engine)


def ensure_user_auth_columns():
    inspector = inspect(engine)
    if "users" not in inspector.get_table_names():
        return

    columns = {column["name"] for column in inspector.get_columns("users")}
    statements = []

    if "mobile_number" not in columns:
        statements.append("ALTER TABLE users ADD COLUMN mobile_number VARCHAR")
    if "password_hash" not in columns:
        statements.append("ALTER TABLE users ADD COLUMN password_hash VARCHAR")

    if statements:
        with engine.begin() as connection:
            for statement in statements:
                connection.execute(text(statement))


ensure_user_auth_columns()

app = FastAPI(
    title="AgroVision API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "http://127.0.0.1:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(user_router)
app.include_router(farm_router)
app.include_router(weather_router)
app.include_router(market_router)
app.include_router(market_sync_router)
app.include_router(sustainability_router)
app.include_router(recommendation_router)
app.include_router(recommendation_history_router)
app.include_router(profile_router)
app.include_router(soil_router)


@app.get("/")
def root():
    return {
        "message": "AgroVision API Running"
    }
