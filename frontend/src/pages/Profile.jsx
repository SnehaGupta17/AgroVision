import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  AlertCircle,
  Calendar,
  Download,
  Droplets,
  Edit3,
  FileText,
  HeartPulse,
  History,
  Landmark,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  Save,
  Sprout,
  User,
  Wheat
} from "lucide-react";

import { StatCardSkeleton } from "../components/common/Skeleton";
import {
  fetchFarmerProfile,
  fetchFarmerProfileStats,
  refreshFarmerProfile,
  updateFarmerProfile
} from "../services/profileService";
import { getAuthUser } from "../services/authService";

const emptyProfile = {
  full_name: "",
  mobile_number: "",
  email: "",
  state: "",
  district: "",
  village: "",
  farm_size: "",
  soil_type: "",
  water_availability: "",
  preferred_crops: [],
  profile_photo: ""
};

const defaultStats = {
  recommended_crops_generated: 0,
  government_schemes_eligible: 0,
  farm_health_score: 0,
  last_recommendation_date: null
};

const fieldClass =
  "w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-700 outline-none transition-colors focus:border-green-500 focus:bg-white focus:ring-2 focus:ring-green-100";

const readOnlyClass =
  "w-full rounded-xl border border-gray-100 bg-gray-50 px-3 py-2.5 text-sm font-semibold text-gray-800";

const formatDate = (value) => {
  if (!value) return "N/A";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
};

const getInitials = (name) => {
  if (!name) return "FP";
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "FP";
};

const normalizeProfile = (profile) => ({
  ...emptyProfile,
  ...profile,
  farm_size: profile?.farm_size ?? "",
  preferred_crops: Array.isArray(profile?.preferred_crops) ? profile.preferred_crops : []
});

function ProfileSkeleton() {
  return (
    <div className="max-w-7xl mx-auto pb-8 space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((item) => (
          <StatCardSkeleton key={item} />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm animate-pulse lg:col-span-1">
          <div className="w-28 h-28 rounded-full bg-gray-200 mx-auto mb-5" />
          <div className="h-6 bg-gray-200 rounded-full w-2/3 mx-auto mb-3" />
          <div className="h-4 bg-gray-200 rounded-full w-1/2 mx-auto" />
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm animate-pulse lg:col-span-2 space-y-4">
          <div className="h-5 bg-gray-200 rounded-full w-40" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="h-12 bg-gray-100 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailField({ label, value, icon: Icon }) {
  return (
    <div>
      <label className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1.5 flex items-center gap-1.5">
        {Icon && <Icon className="w-3.5 h-3.5" />} {label}
      </label>
      <div className={readOnlyClass}>{value || "N/A"}</div>
    </div>
  );
}

function StatCard({ title, value, helper, icon: Icon, color }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm flex items-center justify-between"
    >
      <div className="space-y-1.5">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">{title}</span>
        <span className="text-2xl font-extrabold text-gray-800 block">{value}</span>
        <p className="text-[10px] text-gray-400">{helper}</p>
      </div>
      <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center shrink-0`}>
        <Icon className="w-6 h-6" />
      </div>
    </motion.div>
  );
}

export default function Profile() {
  const authUser = getAuthUser();
  const authProfileSeed = {
    ...emptyProfile,
    full_name: authUser?.name || "",
    mobile_number: authUser?.mobile_number || "",
    email: authUser?.email || ""
  };
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState(defaultStats);
  const [formData, setFormData] = useState(authProfileSeed);
  const [status, setStatus] = useState("loading");
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const cropText = useMemo(() => formData.preferred_crops.join(", "), [formData.preferred_crops]);

  const loadProfile = async (forceRefresh = false) => {
    if (forceRefresh) {
      setRefreshing(true);
    } else {
      setStatus("loading");
    }

    try {
      const data = forceRefresh
        ? await refreshFarmerProfile()
        : {
            profile: await fetchFarmerProfile(),
            stats: await fetchFarmerProfileStats().catch(() => defaultStats)
          };

      const normalized = normalizeProfile(data.profile);
      setProfile(normalized);
      setFormData(normalized);
      setStats(data.stats || defaultStats);
      setStatus("loaded");
      setIsEditing(false);
    } catch (error) {
      if (error.response?.status === 404) {
        setProfile(null);
        setFormData(authProfileSeed);
        setStats(defaultStats);
        setStatus("empty");
      } else {
        setStatus("error");
      }
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    Promise.resolve().then(() => loadProfile(false));
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: name === "farm_size" ? value : value
    }));
  };

  const handleCropChange = (event) => {
    setFormData((current) => ({
      ...current,
      preferred_crops: event.target.value
        .split(",")
        .map((crop) => crop.trim())
        .filter(Boolean)
    }));
  };

  const handleSave = async (event) => {
    event.preventDefault();
    setSaving(true);

    try {
      await updateFarmerProfile({
        ...formData,
        farm_size: Number(formData.farm_size) || 0,
        profile_photo: formData.profile_photo || null
      });
      toast.success("Profile updated successfully");
      await loadProfile(true);
    } catch (error) {
      const message = error.response?.data?.detail || "Unable to save profile";
      toast.error(Array.isArray(message) ? "Please check the profile fields" : message);
    } finally {
      setSaving(false);
    }
  };

  const downloadProfile = () => {
    const data = JSON.stringify({ profile, stats }, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "agrovision-farmer-profile.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  if (status === "loading") {
    return <ProfileSkeleton />;
  }

  if (status === "error") {
    return (
      <div className="max-w-4xl mx-auto p-4 md:p-6">
        <div className="bg-white rounded-2xl p-10 shadow-sm border border-gray-100 text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Unable to load profile</h1>
          <p className="text-gray-500 text-sm mb-6">Please check that the backend is running and try again.</p>
          <button
            onClick={() => loadProfile(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors"
          >
            <RefreshCw className="w-4 h-4" /> Refresh
          </button>
        </div>
      </div>
    );
  }

  const hasProfile = status === "loaded" && profile;
  const shownProfile = hasProfile ? profile : formData;

  return (
    <div className="max-w-7xl mx-auto pb-8 space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2.5">
            <User className="w-8 h-8 text-green-600" /> Farmer Profile
          </h1>
          <p className="text-gray-500 mt-1 text-sm md:text-base">
            Manage farmer identity, farm information, eligibility signals, and account history.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => loadProfile(true)}
            disabled={refreshing}
            className="px-3.5 py-2 rounded-xl border border-gray-200 text-gray-650 hover:bg-gray-50 hover:border-gray-300 font-semibold text-xs flex items-center gap-1.5 transition-colors disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} /> Refresh
          </button>
          <button
            onClick={() => {
              setIsEditing(true);
              if (!hasProfile) setStatus("empty");
            }}
            className="px-3.5 py-2 rounded-xl bg-green-600 text-white hover:bg-green-700 font-semibold text-xs flex items-center gap-1.5 transition-colors"
          >
            <Edit3 className="w-3.5 h-3.5" /> Edit Profile
          </button>
        </div>
      </div>

      {status === "empty" && !isEditing && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border border-gray-100 p-10 text-center shadow-sm"
        >
          <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">No farmer profile found</h2>
          <p className="text-sm text-gray-500 max-w-xl mx-auto mb-6">
            Create the farmer profile once, then AgroVision will reuse the cached data across dashboard visits.
          </p>
          <button
            onClick={() => setIsEditing(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors"
          >
            <Edit3 className="w-4 h-4" /> Create Profile
          </button>
        </motion.div>
      )}

      {(hasProfile || isEditing) && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Recommended Crops Generated"
              value={stats.recommended_crops_generated}
              helper="From saved recommendation history"
              icon={Sprout}
              color="bg-green-50 text-green-600"
            />
            <StatCard
              title="Government Schemes Eligible"
              value={stats.government_schemes_eligible}
              helper="Based on farm profile signals"
              icon={Landmark}
              color="bg-blue-50 text-blue-600"
            />
            <StatCard
              title="Farm Health Score"
              value={`${stats.farm_health_score}%`}
              helper="Profile completeness plus crop confidence"
              icon={HeartPulse}
              color="bg-amber-50 text-amber-600"
            />
            <StatCard
              title="Last Recommendation Date"
              value={formatDate(stats.last_recommendation_date)}
              helper="Latest generated report"
              icon={Calendar}
              color="bg-purple-50 text-purple-600"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm"
            >
              <div className="flex flex-col items-center text-center">
                {shownProfile.profile_photo ? (
                  <img
                    src={shownProfile.profile_photo}
                    alt={shownProfile.full_name || "Farmer profile"}
                    className="w-28 h-28 rounded-full object-cover border-4 border-green-50 shadow-sm"
                  />
                ) : (
                  <div className="w-28 h-28 rounded-full bg-green-50 text-green-700 border-4 border-green-100 flex items-center justify-center text-3xl font-extrabold shadow-sm">
                    {getInitials(shownProfile.full_name)}
                  </div>
                )}
                <h2 className="text-2xl font-extrabold text-gray-900 mt-5">{shownProfile.full_name || "New Farmer"}</h2>
                <p className="text-sm text-gray-500 flex items-center gap-1.5 mt-1">
                  <MapPin className="w-4 h-4" /> {[shownProfile.village, shownProfile.district, shownProfile.state].filter(Boolean).join(", ") || "Location pending"}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3">
                <button
                  onClick={() => setIsEditing(true)}
                  className="w-full px-4 py-3 rounded-xl bg-green-600 text-white font-bold hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Edit3 className="w-4 h-4" /> Edit Profile
                </button>
                <Link to="/recommendation" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 text-gray-700 font-bold hover:bg-green-50 hover:text-green-700 transition-colors flex items-center justify-center gap-2">
                  <Sprout className="w-4 h-4" /> Generate Recommendation
                </Link>
                <Link to="/history" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 text-gray-700 font-bold hover:bg-orange-50 hover:text-orange-700 transition-colors flex items-center justify-center gap-2">
                  <History className="w-4 h-4" /> View History
                </Link>
                <Link to="/schemes" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 text-gray-700 font-bold hover:bg-blue-50 hover:text-blue-700 transition-colors flex items-center justify-center gap-2">
                  <Landmark className="w-4 h-4" /> Government Schemes
                </Link>
                <button
                  onClick={downloadProfile}
                  disabled={!hasProfile}
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 text-gray-700 font-bold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Download className="w-4 h-4" /> Download Profile
                </button>
              </div>

              <div className="mt-6 pt-5 border-t border-gray-100 space-y-3 text-xs text-gray-500">
                <div className="flex items-center justify-between">
                  <span>Member Since</span>
                  <span className="font-bold text-gray-700">{formatDate(profile?.created_at)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Last Updated</span>
                  <span className="font-bold text-gray-700">{formatDate(profile?.updated_at)}</span>
                </div>
              </div>
            </motion.div>

            <motion.form
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleSave}
              className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Profile Details</h3>
                  <p className="text-xs text-gray-400">Identity, contact, location, and farm profile data.</p>
                </div>
                {isEditing && (
                  <div className="flex gap-2">
                    {hasProfile && (
                      <button
                        type="button"
                        onClick={() => {
                          setFormData(profile);
                          setIsEditing(false);
                        }}
                        className="px-3.5 py-2 rounded-xl border border-gray-200 text-gray-600 font-semibold text-xs hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={saving}
                      className="px-3.5 py-2 rounded-xl bg-green-600 text-white font-semibold text-xs hover:bg-green-700 disabled:opacity-60 flex items-center gap-1.5"
                    >
                      {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                      Save Changes
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-5">
                <div>
                  <h4 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <User className="w-4 h-4 text-green-600" /> Personal Information
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {isEditing ? (
                      <>
                        <div>
                          <label className="text-xs font-bold text-gray-500 mb-1.5 block">Full Name</label>
                          <input name="full_name" value={formData.full_name} onChange={handleChange} required className={fieldClass} />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-gray-500 mb-1.5 block">Mobile Number</label>
                          <input name="mobile_number" value={formData.mobile_number} onChange={handleChange} required className={fieldClass} />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-gray-500 mb-1.5 block">Email</label>
                          <input name="email" type="email" value={formData.email} onChange={handleChange} required className={fieldClass} />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-gray-500 mb-1.5 block">Profile Photo URL</label>
                          <input name="profile_photo" value={formData.profile_photo || ""} onChange={handleChange} className={fieldClass} />
                        </div>
                      </>
                    ) : (
                      <>
                        <DetailField label="Full Name" value={profile.full_name} icon={User} />
                        <DetailField label="Mobile Number" value={profile.mobile_number} icon={Phone} />
                        <DetailField label="Email" value={profile.email} icon={Mail} />
                        <DetailField label="Location" value={[profile.village, profile.district, profile.state].filter(Boolean).join(", ")} icon={MapPin} />
                      </>
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-green-600" /> Location
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {["state", "district", "village"].map((field) => (
                      <div key={field}>
                        <label className="text-xs font-bold text-gray-500 mb-1.5 block capitalize">{field.replace("_", " ")}</label>
                        {isEditing ? (
                          <input name={field} value={formData[field]} onChange={handleChange} required className={fieldClass} />
                        ) : (
                          <div className={readOnlyClass}>{profile[field] || "N/A"}</div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <Wheat className="w-4 h-4 text-green-600" /> Farm Information
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-gray-500 mb-1.5 block">Farm Size (Acres)</label>
                      {isEditing ? (
                        <input name="farm_size" type="number" step="0.1" min="0" value={formData.farm_size} onChange={handleChange} required className={fieldClass} />
                      ) : (
                        <div className={readOnlyClass}>{profile.farm_size} Acres</div>
                      )}
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-500 mb-1.5 block">Soil Type</label>
                      {isEditing ? (
                        <input name="soil_type" value={formData.soil_type} onChange={handleChange} required className={fieldClass} />
                      ) : (
                        <div className={readOnlyClass}>{profile.soil_type || "N/A"}</div>
                      )}
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-500 mb-1.5 block">Water Availability</label>
                      {isEditing ? (
                        <input name="water_availability" value={formData.water_availability} onChange={handleChange} required className={fieldClass} />
                      ) : (
                        <div className={readOnlyClass}>{profile.water_availability || "N/A"}</div>
                      )}
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-500 mb-1.5 block">Preferred Crops</label>
                      {isEditing ? (
                        <input value={cropText} onChange={handleCropChange} placeholder="Wheat, Cotton, Sugarcane" className={fieldClass} />
                      ) : (
                        <div className={readOnlyClass}>{profile.preferred_crops.length ? profile.preferred_crops.join(", ") : "N/A"}</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {!isEditing && (
                <div className="border-t border-gray-100 pt-4 flex flex-wrap gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-50 text-green-700 font-semibold">
                    <FileText className="w-3.5 h-3.5" /> Profile synced from backend
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 font-semibold">
                    <Droplets className="w-3.5 h-3.5" /> {profile.water_availability || "Water source pending"}
                  </span>
                </div>
              )}
            </motion.form>
          </div>
        </>
      )}
    </div>
  );
}
