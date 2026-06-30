import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  Bell,
  Database,
  Download,
  Eye,
  Globe2,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Moon,
  RefreshCw,
  RotateCcw,
  Save,
  Shield,
  Smartphone,
  Sun,
  Thermometer,
  Trash2,
  User,
  Users,
  Zap
} from "lucide-react";

import { useSettings } from "../hooks/useSettings";
import { clearApiCache } from "../services/api";

const defaultSettings = {
  account: {
    full_name: "",
    email: "",
    mobile_number: ""
  },
  security: {
    two_factor_enabled: false,
    active_login_sessions: []
  },
  preferences: {
    theme: "system",
    language: "english",
    temperature_unit: "celsius",
    area_unit: "acres"
  },
  notifications: {
    weather_alerts: true,
    market_alerts: true,
    government_scheme_alerts: true,
    crop_recommendation_alerts: true,
    email_notifications: true,
    sms_notifications: false,
    push_notifications: true
  },
  data_management: {
    cache_actions: {}
  },
  privacy: {
    data_sharing_enabled: false,
    profile_visibility: "private",
    delete_account_requested: false,
    delete_account_requested_at: null
  }
};

const fieldClass =
  "w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-700 outline-none transition-colors focus:border-green-500 focus:bg-white focus:ring-2 focus:ring-green-100";

const sectionMotion = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 }
};

const cloneSettings = (value) => JSON.parse(JSON.stringify({ ...defaultSettings, ...value }));

const mergeSettings = (value) => ({
  account: { ...defaultSettings.account, ...(value?.account || {}) },
  security: { ...defaultSettings.security, ...(value?.security || {}) },
  preferences: { ...defaultSettings.preferences, ...(value?.preferences || {}) },
  notifications: { ...defaultSettings.notifications, ...(value?.notifications || {}) },
  data_management: { ...defaultSettings.data_management, ...(value?.data_management || {}) },
  privacy: { ...defaultSettings.privacy, ...(value?.privacy || {}) }
});

const formatActionTime = (value) => {
  if (!value) return "Not refreshed yet";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not refreshed yet";

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit"
  });
};

function SettingsSkeleton() {
  return (
    <div className="max-w-7xl mx-auto pb-8 space-y-6">
      <div className="h-16 bg-white border border-gray-100 rounded-2xl animate-pulse" />
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm animate-pulse space-y-4">
            <div className="h-5 bg-gray-200 rounded-full w-44" />
            <div className="h-11 bg-gray-100 rounded-xl" />
            <div className="h-11 bg-gray-100 rounded-xl" />
            <div className="h-11 bg-gray-100 rounded-xl" />
          </div>
        ))}
      </div>
    </div>
  );
}

function Section({ title, description, icon: Icon, children, className = "" }) {
  return (
    <motion.section
      {...sectionMotion}
      className={`bg-white rounded-2xl border border-gray-100 p-6 shadow-sm ${className}`}
    >
      <div className="flex items-start gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center shrink-0">
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-lg font-extrabold text-gray-900">{title}</h2>
          <p className="text-xs text-gray-400 mt-0.5">{description}</p>
        </div>
      </div>
      {children}
    </motion.section>
  );
}

function TextField({ label, icon: Icon, ...props }) {
  return (
    <label className="block">
      <span className="text-xs font-bold text-gray-500 mb-1.5 flex items-center gap-1.5">
        {Icon && <Icon className="w-3.5 h-3.5" />} {label}
      </span>
      <input {...props} className={fieldClass} />
    </label>
  );
}

function ToggleRow({ label, description, checked, onChange, icon: Icon }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 border-b border-gray-50 last:border-b-0">
      <div className="flex items-start gap-3 min-w-0">
        {Icon && (
          <div className="w-8 h-8 rounded-lg bg-gray-50 text-gray-500 flex items-center justify-center shrink-0">
            <Icon className="w-4 h-4" />
          </div>
        )}
        <div className="min-w-0">
          <p className="text-sm font-bold text-gray-800">{label}</p>
          {description && <p className="text-xs text-gray-400 mt-0.5">{description}</p>}
        </div>
      </div>
      <button
        type="button"
        aria-pressed={checked}
        onClick={() => onChange(!checked)}
        className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${checked ? "bg-green-600" : "bg-gray-200"}`}
      >
        <span
          className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${checked ? "translate-x-5" : "translate-x-1"}`}
        />
      </button>
    </div>
  );
}

function SegmentedControl({ label, value, options, onChange }) {
  return (
    <div>
      <span className="text-xs font-bold text-gray-500 mb-2 block">{label}</span>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`px-3 py-2.5 rounded-xl border text-sm font-bold transition-colors flex items-center justify-center gap-2 ${
              value === option.value
                ? "border-green-500 bg-green-50 text-green-700"
                : "border-gray-100 bg-gray-50 text-gray-500 hover:bg-gray-100"
            }`}
          >
            {option.icon && <option.icon className="w-4 h-4" />}
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Settings() {
  const { settings, isLoading, isError, refetch, saveSettings, isSaving } = useSettings();
  const [formData, setFormData] = useState(defaultSettings);
  const [passwordData, setPasswordData] = useState({ current_password: "", new_password: "" });
  const [localBusyAction, setLocalBusyAction] = useState("");

  useEffect(() => {
    if (settings) {
      const timeoutId = window.setTimeout(() => {
        setFormData(mergeSettings(settings));
        setPasswordData({ current_password: "", new_password: "" });
      }, 0);

      return () => window.clearTimeout(timeoutId);
    }
  }, [settings]);

  const cacheActions = formData.data_management.cache_actions || {};
  const sessions = useMemo(
    () => formData.security.active_login_sessions?.length
      ? formData.security.active_login_sessions
      : [{ id: "current", device: "Current browser", location: "Unknown", last_active: new Date().toISOString() }],
    [formData.security.active_login_sessions]
  );

  const setNestedValue = (section, key, value) => {
    setFormData((current) => ({
      ...current,
      [section]: {
        ...current[section],
        [key]: value
      }
    }));
  };

  const handleSave = async () => {
    try {
      const payload = cloneSettings(formData);
      payload.security.current_password = passwordData.current_password || null;
      payload.security.new_password = passwordData.new_password || null;
      await saveSettings(payload);
      toast.success("Settings saved successfully");
      setPasswordData({ current_password: "", new_password: "" });
    } catch (error) {
      const message = error.response?.data?.detail || "Unable to save settings";
      toast.error(Array.isArray(message) ? "Please check the settings fields" : message);
    }
  };

  const handleReset = () => {
    setFormData(mergeSettings(settings || defaultSettings));
    setPasswordData({ current_password: "", new_password: "" });
    toast.success("Settings reset");
  };

  const markCacheAction = async (key, label) => {
    setLocalBusyAction(key);
    try {
      clearApiCache();
      const nextSettings = mergeSettings({
        ...formData,
        data_management: {
          cache_actions: {
            ...cacheActions,
            [key]: new Date().toISOString()
          }
        }
      });
      setFormData(nextSettings);
      await saveSettings(nextSettings);
      toast.success(`${label} refreshed`);
    } catch (error) {
      toast.error(error.response?.data?.detail || `Unable to refresh ${label.toLowerCase()}`);
    } finally {
      setLocalBusyAction("");
    }
  };

  const requestDeleteAccount = async () => {
    setLocalBusyAction("delete-account");
    try {
      const nextSettings = mergeSettings({
        ...formData,
        privacy: {
          ...formData.privacy,
          delete_account_requested: true,
          delete_account_requested_at: new Date().toISOString()
        }
      });
      setFormData(nextSettings);
      await saveSettings(nextSettings);
      toast.success("Account deletion request saved");
    } catch (error) {
      toast.error(error.response?.data?.detail || "Unable to request account deletion");
    } finally {
      setLocalBusyAction("");
    }
  };

  const logoutAllDevices = () => {
    setNestedValue("security", "active_login_sessions", [
      {
        id: "current",
        device: "Current browser",
        location: "This device",
        last_active: new Date().toISOString()
      }
    ]);
    toast.success("Other sessions marked for logout");
  };

  const downloadMyData = () => {
    const blob = new Blob([JSON.stringify(formData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "agrovision-settings-data.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  if (isLoading) return <SettingsSkeleton />;

  if (isError) {
    return (
      <div className="max-w-4xl mx-auto p-4 md:p-6">
        <div className="bg-white rounded-2xl p-10 shadow-sm border border-gray-100 text-center">
          <Shield className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Unable to load settings</h1>
          <p className="text-gray-500 text-sm mb-6">Please check that the backend is running and try again.</p>
          <button
            onClick={() => refetch()}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors"
          >
            <RefreshCw className="w-4 h-4" /> Refresh
          </button>
        </div>
      </div>
    );
  }

  const notificationOptions = [
    ["weather_alerts", "Weather Alerts", "Rain, heat, wind, and severe weather signals.", Zap],
    ["market_alerts", "Market Alerts", "Price movement and mandi intelligence.", Database],
    ["government_scheme_alerts", "Government Scheme Alerts", "Eligibility and scheme updates.", Bell],
    ["crop_recommendation_alerts", "Crop Recommendation Alerts", "Recommendation and advisory changes.", Thermometer],
    ["email_notifications", "Email Notifications", "Send alerts to the registered email.", Mail],
    ["sms_notifications", "SMS Notifications", "Send important alerts to mobile number.", Smartphone],
    ["push_notifications", "Push Notifications", "Browser and app push updates.", Bell]
  ];

  const cacheButtons = [
    ["weather", "Refresh Weather Cache"],
    ["market", "Refresh Market Cache"],
    ["schemes", "Refresh Government Schemes"],
    ["recommendations", "Clear Recommendation Cache"],
    ["application", "Clear Application Cache"]
  ];

  return (
    <div className="max-w-7xl mx-auto pb-8 space-y-6">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2.5">
            <Shield className="w-8 h-8 text-green-600" /> Settings
          </h1>
          <p className="text-gray-500 mt-1 text-sm md:text-base">
            Manage account access, preferences, alerts, cache controls, and privacy.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            disabled={isSaving}
            className="px-3.5 py-2 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 font-semibold text-xs flex items-center gap-1.5 transition-colors disabled:opacity-60"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="px-4 py-2 rounded-xl bg-green-600 text-white hover:bg-green-700 font-semibold text-xs flex items-center gap-1.5 transition-colors disabled:opacity-60"
          >
            {isSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            Save Changes
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <Section title="Account Settings" description="Editable identity and contact information." icon={User}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TextField
              label="Full Name"
              icon={User}
              value={formData.account.full_name}
              onChange={(event) => setNestedValue("account", "full_name", event.target.value)}
            />
            <TextField
              label="Email"
              icon={Mail}
              type="email"
              value={formData.account.email}
              onChange={(event) => setNestedValue("account", "email", event.target.value)}
            />
            <TextField
              label="Mobile Number"
              icon={Smartphone}
              value={formData.account.mobile_number}
              onChange={(event) => setNestedValue("account", "mobile_number", event.target.value)}
            />
          </div>
        </Section>

        <Section title="Security" description="Password, two-factor access, and active sessions." icon={Lock}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <TextField
              label="Current Password"
              icon={Lock}
              type="password"
              value={passwordData.current_password}
              onChange={(event) => setPasswordData((current) => ({ ...current, current_password: event.target.value }))}
            />
            <TextField
              label="New Password"
              icon={Shield}
              type="password"
              value={passwordData.new_password}
              onChange={(event) => setPasswordData((current) => ({ ...current, new_password: event.target.value }))}
            />
          </div>
          <ToggleRow
            label="Two-Factor Authentication"
            description="Require an additional verification step during login."
            checked={formData.security.two_factor_enabled}
            onChange={(value) => setNestedValue("security", "two_factor_enabled", value)}
            icon={Shield}
          />
          <div className="mt-4 rounded-xl border border-gray-100 overflow-hidden">
            <div className="px-4 py-3 bg-gray-50 flex items-center justify-between gap-3">
              <span className="text-sm font-bold text-gray-800 flex items-center gap-2">
                <Users className="w-4 h-4 text-green-600" /> Active Login Sessions
              </span>
              <button
                type="button"
                onClick={logoutAllDevices}
                className="px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-xs font-bold text-gray-600 hover:bg-red-50 hover:text-red-600 flex items-center gap-1.5"
              >
                <LogOut className="w-3.5 h-3.5" /> Logout From All Devices
              </button>
            </div>
            {sessions.map((session) => (
              <div key={session.id} className="px-4 py-3 border-t border-gray-100 text-sm flex items-center justify-between gap-3">
                <div>
                  <p className="font-bold text-gray-800">{session.device || "Unknown device"}</p>
                  <p className="text-xs text-gray-400">{session.location || "Unknown location"}</p>
                </div>
                <span className="text-xs font-semibold text-gray-500">{formatActionTime(session.last_active)}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Preferences" description="Theme, language, and field measurement units." icon={Globe2}>
          <div className="space-y-5">
            <SegmentedControl
              label="Theme"
              value={formData.preferences.theme}
              onChange={(value) => setNestedValue("preferences", "theme", value)}
              options={[
                { label: "Light", value: "light", icon: Sun },
                { label: "Dark", value: "dark", icon: Moon },
                { label: "System", value: "system", icon: Smartphone }
              ]}
            />
            <SegmentedControl
              label="Language"
              value={formData.preferences.language}
              onChange={(value) => setNestedValue("preferences", "language", value)}
              options={[
                { label: "English", value: "english", icon: Globe2 },
                { label: "Marathi", value: "marathi", icon: Globe2 }
              ]}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SegmentedControl
                label="Temperature"
                value={formData.preferences.temperature_unit}
                onChange={(value) => setNestedValue("preferences", "temperature_unit", value)}
                options={[
                  { label: "Celsius", value: "celsius", icon: Thermometer },
                  { label: "Fahrenheit", value: "fahrenheit", icon: Thermometer }
                ]}
              />
              <SegmentedControl
                label="Area"
                value={formData.preferences.area_unit}
                onChange={(value) => setNestedValue("preferences", "area_unit", value)}
                options={[
                  { label: "Acres", value: "acres", icon: Database },
                  { label: "Hectares", value: "hectares", icon: Database }
                ]}
              />
            </div>
          </div>
        </Section>

        <Section title="Notification Preferences" description="Choose which alerts AgroVision should send." icon={Bell}>
          <div>
            {notificationOptions.map(([key, label, description, Icon]) => (
              <ToggleRow
                key={key}
                label={label}
                description={description}
                icon={Icon}
                checked={formData.notifications[key]}
                onChange={(value) => setNestedValue("notifications", key, value)}
              />
            ))}
          </div>
        </Section>

        <Section title="Data Management" description="Refresh cached data used by dashboards and recommendations." icon={Database}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {cacheButtons.map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => markCacheAction(key, label)}
                disabled={Boolean(localBusyAction)}
                className="rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 text-left hover:bg-green-50 hover:border-green-100 transition-colors disabled:opacity-60"
              >
                <span className="flex items-center gap-2 text-sm font-bold text-gray-800">
                  {localBusyAction === key ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4 text-green-600" />}
                  {label}
                </span>
                <span className="block text-xs text-gray-400 mt-1">{formatActionTime(cacheActions[key])}</span>
              </button>
            ))}
          </div>
        </Section>

        <Section title="Privacy" description="Control account data, sharing, and profile visibility." icon={Eye}>
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={downloadMyData}
                className="px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 text-gray-700 font-bold hover:bg-green-50 hover:text-green-700 transition-colors flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" /> Download My Data
              </button>
              <button
                type="button"
                onClick={requestDeleteAccount}
                disabled={localBusyAction === "delete-account"}
                className="px-4 py-3 rounded-xl bg-red-50 border border-red-100 text-red-600 font-bold hover:bg-red-100 transition-colors flex items-center justify-center gap-2"
              >
                {localBusyAction === "delete-account" ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                Delete Account
              </button>
            </div>
            {formData.privacy.delete_account_requested && (
              <div className="rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-xs font-semibold text-red-600">
                Account deletion requested on {formatActionTime(formData.privacy.delete_account_requested_at)}.
              </div>
            )}
            <ToggleRow
              label="Data Sharing Preferences"
              description="Allow AgroVision to use anonymized data for better recommendations."
              checked={formData.privacy.data_sharing_enabled}
              onChange={(value) => setNestedValue("privacy", "data_sharing_enabled", value)}
              icon={Shield}
            />
            <SegmentedControl
              label="Profile Visibility"
              value={formData.privacy.profile_visibility}
              onChange={(value) => setNestedValue("privacy", "profile_visibility", value)}
              options={[
                { label: "Private", value: "private", icon: Lock },
                { label: "Advisors", value: "advisors", icon: Users },
                { label: "Public", value: "public", icon: Eye }
              ]}
            />
          </div>
        </Section>
      </div>
    </div>
  );
}
