import hashlib
import hmac
import json
import secrets
from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.database.dependencies import get_db
from app.models.user import User
from app.models.user_settings import UserSettings
from app.schemas.settings_schema import SettingsPayload

router = APIRouter(prefix="/settings", tags=["Settings"])


def _hash_password(password: str) -> str:
    salt = secrets.token_hex(16)
    password_hash = hashlib.pbkdf2_hmac(
        "sha256",
        password.encode("utf-8"),
        salt.encode("utf-8"),
        100000
    ).hex()
    return f"{salt}${password_hash}"


def _verify_password(password: str, stored_hash: str | None) -> bool:
    if not stored_hash or "$" not in stored_hash:
        return False

    salt, expected_hash = stored_hash.split("$", 1)
    password_hash = hashlib.pbkdf2_hmac(
        "sha256",
        password.encode("utf-8"),
        salt.encode("utf-8"),
        100000
    ).hex()
    return hmac.compare_digest(password_hash, expected_hash)


def _json_loads(value, fallback):
    try:
        return json.loads(value or "")
    except (TypeError, json.JSONDecodeError):
        return fallback


def _resolve_user(db: Session, user_id: str | None):
    if user_id:
        return db.query(User).filter(User.id == user_id).first()
    return db.query(User).order_by(User.created_at.asc()).first()


def _settings_key(user: User | None, user_id: str | None):
    return user.id if user else (user_id or "default")


def _get_or_create_settings(db: Session, user_id: str):
    settings = db.query(UserSettings).filter(UserSettings.user_id == user_id).first()
    if settings is None:
        settings = UserSettings(
            user_id=user_id,
            active_login_sessions=json.dumps([
                {
                    "id": "current",
                    "device": "Current browser",
                    "location": "Unknown",
                    "last_active": datetime.utcnow().isoformat()
                }
            ]),
            cache_actions=json.dumps({})
        )
        db.add(settings)
        db.commit()
        db.refresh(settings)
    return settings


def _serialize_settings(user: User | None, settings: UserSettings):
    return {
        "account": {
            "full_name": user.name if user and user.name else "",
            "email": user.email if user and user.email else "",
            "mobile_number": user.mobile_number if user and user.mobile_number else ""
        },
        "security": {
            "two_factor_enabled": settings.two_factor_enabled,
            "active_login_sessions": _json_loads(settings.active_login_sessions, [])
        },
        "preferences": {
            "theme": settings.theme,
            "language": settings.language,
            "temperature_unit": settings.temperature_unit,
            "area_unit": settings.area_unit
        },
        "notifications": {
            "weather_alerts": settings.weather_alerts,
            "market_alerts": settings.market_alerts,
            "government_scheme_alerts": settings.government_scheme_alerts,
            "crop_recommendation_alerts": settings.crop_recommendation_alerts,
            "email_notifications": settings.email_notifications,
            "sms_notifications": settings.sms_notifications,
            "push_notifications": settings.push_notifications
        },
        "data_management": {
            "cache_actions": _json_loads(settings.cache_actions, {})
        },
        "privacy": {
            "data_sharing_enabled": settings.data_sharing_enabled,
            "profile_visibility": settings.profile_visibility,
            "delete_account_requested": settings.delete_account_requested,
            "delete_account_requested_at": (
                settings.delete_account_requested_at.isoformat()
                if settings.delete_account_requested_at
                else None
            )
        }
    }


@router.get("", response_model=SettingsPayload)
def get_settings(
    user_id: str | None = Query(default=None),
    db: Session = Depends(get_db)
):
    user = _resolve_user(db, user_id)
    settings = _get_or_create_settings(db, _settings_key(user, user_id))
    return _serialize_settings(user, settings)


@router.put("", response_model=SettingsPayload)
def update_settings(
    payload: SettingsPayload,
    user_id: str | None = Query(default=None),
    db: Session = Depends(get_db)
):
    user = _resolve_user(db, user_id)
    settings = _get_or_create_settings(db, _settings_key(user, user_id))

    if user:
        email_owner = db.query(User).filter(User.email == str(payload.account.email), User.id != user.id).first()
        if email_owner:
            raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Email is already in use")

        mobile_owner = (
            db.query(User)
            .filter(User.mobile_number == payload.account.mobile_number, User.id != user.id)
            .first()
        )
        if mobile_owner:
            raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Mobile number is already in use")

        user.name = payload.account.full_name
        user.email = str(payload.account.email)
        user.mobile_number = payload.account.mobile_number

        if payload.security.new_password:
            if not payload.security.current_password or not _verify_password(payload.security.current_password, user.password_hash):
                raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Current password is incorrect")
            user.password_hash = _hash_password(payload.security.new_password)

    settings.two_factor_enabled = payload.security.two_factor_enabled
    settings.active_login_sessions = json.dumps(payload.security.active_login_sessions)

    settings.theme = payload.preferences.theme
    settings.language = payload.preferences.language
    settings.temperature_unit = payload.preferences.temperature_unit
    settings.area_unit = payload.preferences.area_unit

    settings.weather_alerts = payload.notifications.weather_alerts
    settings.market_alerts = payload.notifications.market_alerts
    settings.government_scheme_alerts = payload.notifications.government_scheme_alerts
    settings.crop_recommendation_alerts = payload.notifications.crop_recommendation_alerts
    settings.email_notifications = payload.notifications.email_notifications
    settings.sms_notifications = payload.notifications.sms_notifications
    settings.push_notifications = payload.notifications.push_notifications

    settings.cache_actions = json.dumps(payload.data_management.cache_actions)
    settings.data_sharing_enabled = payload.privacy.data_sharing_enabled
    settings.profile_visibility = payload.privacy.profile_visibility
    settings.delete_account_requested = payload.privacy.delete_account_requested
    if payload.privacy.delete_account_requested and settings.delete_account_requested_at is None:
        settings.delete_account_requested_at = datetime.utcnow()
    if not payload.privacy.delete_account_requested:
        settings.delete_account_requested_at = None

    db.commit()
    db.refresh(settings)
    if user:
        db.refresh(user)

    return _serialize_settings(user, settings)
