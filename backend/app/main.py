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
from app.api.notification_routes import router as notification_router
from app.api.settings_routes import router as settings_router

# Import all models
from app.models.user import User
from app.models.farm import Farm
from app.models.market_price import MarketPrice
from app.models.analysis import Analysis
from app.models.recommendation import Recommendation
from app.models.recommendation_history import RecommendationHistory
from app.models.farmer_profile import FarmerProfile
from app.models.notification import Notification
from app.models.user_settings import UserSettings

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


def ensure_user_settings_columns():
    inspector = inspect(engine)
    if "user_settings" not in inspector.get_table_names():
        return

    columns = {column["name"] for column in inspector.get_columns("user_settings")}
    statements = []

    column_definitions = {
        "theme": "VARCHAR DEFAULT 'system'",
        "language": "VARCHAR DEFAULT 'english'",
        "temperature_unit": "VARCHAR DEFAULT 'celsius'",
        "area_unit": "VARCHAR DEFAULT 'acres'",
        "two_factor_enabled": "BOOLEAN DEFAULT false",
        "active_login_sessions": "TEXT DEFAULT '[]'",
        "weather_alerts": "BOOLEAN DEFAULT true",
        "market_alerts": "BOOLEAN DEFAULT true",
        "government_scheme_alerts": "BOOLEAN DEFAULT true",
        "crop_recommendation_alerts": "BOOLEAN DEFAULT true",
        "email_notifications": "BOOLEAN DEFAULT true",
        "sms_notifications": "BOOLEAN DEFAULT false",
        "push_notifications": "BOOLEAN DEFAULT true",
        "cache_actions": "TEXT DEFAULT '{}'",
        "data_sharing_enabled": "BOOLEAN DEFAULT false",
        "profile_visibility": "VARCHAR DEFAULT 'private'",
        "delete_account_requested": "BOOLEAN DEFAULT false",
        "delete_account_requested_at": "TIMESTAMP",
        "created_at": "TIMESTAMP",
        "updated_at": "TIMESTAMP"
    }

    for column_name, column_type in column_definitions.items():
        if column_name not in columns:
            statements.append(f"ALTER TABLE user_settings ADD COLUMN {column_name} {column_type}")

    if statements:
        with engine.begin() as connection:
            for statement in statements:
                connection.execute(text(statement))


ensure_user_auth_columns()
ensure_user_settings_columns()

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
app.include_router(notification_router)
app.include_router(settings_router)


@app.get("/")
def root():
    return {
        "message": "AgroVision API Running"
    }
