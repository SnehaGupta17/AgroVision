from datetime import datetime
import uuid

from sqlalchemy import Boolean, Column, DateTime, String, Text

from app.database.database import Base


class UserSettings(Base):
    __tablename__ = "user_settings"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String, unique=True, nullable=False, index=True)

    theme = Column(String, default="system")
    language = Column(String, default="english")
    temperature_unit = Column(String, default="celsius")
    area_unit = Column(String, default="acres")

    two_factor_enabled = Column(Boolean, default=False)
    active_login_sessions = Column(Text, default="[]")

    weather_alerts = Column(Boolean, default=True)
    market_alerts = Column(Boolean, default=True)
    government_scheme_alerts = Column(Boolean, default=True)
    crop_recommendation_alerts = Column(Boolean, default=True)
    email_notifications = Column(Boolean, default=True)
    sms_notifications = Column(Boolean, default=False)
    push_notifications = Column(Boolean, default=True)

    cache_actions = Column(Text, default="{}")
    data_sharing_enabled = Column(Boolean, default=False)
    profile_visibility = Column(String, default="private")
    delete_account_requested = Column(Boolean, default=False)
    delete_account_requested_at = Column(DateTime, nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
