from pydantic import BaseModel, EmailStr


class AccountSettings(BaseModel):
    full_name: str = ""
    email: EmailStr | str = ""
    mobile_number: str = ""


class SecuritySettings(BaseModel):
    two_factor_enabled: bool = False
    active_login_sessions: list[dict] = []
    current_password: str | None = None
    new_password: str | None = None


class PreferencesSettings(BaseModel):
    theme: str = "system"
    language: str = "english"
    temperature_unit: str = "celsius"
    area_unit: str = "acres"


class NotificationSettings(BaseModel):
    weather_alerts: bool = True
    market_alerts: bool = True
    government_scheme_alerts: bool = True
    crop_recommendation_alerts: bool = True
    email_notifications: bool = True
    sms_notifications: bool = False
    push_notifications: bool = True


class DataManagementSettings(BaseModel):
    cache_actions: dict[str, str] = {}


class PrivacySettings(BaseModel):
    data_sharing_enabled: bool = False
    profile_visibility: str = "private"
    delete_account_requested: bool = False
    delete_account_requested_at: str | None = None


class SettingsPayload(BaseModel):
    account: AccountSettings = AccountSettings()
    security: SecuritySettings = SecuritySettings()
    preferences: PreferencesSettings = PreferencesSettings()
    notifications: NotificationSettings = NotificationSettings()
    data_management: DataManagementSettings = DataManagementSettings()
    privacy: PrivacySettings = PrivacySettings()
