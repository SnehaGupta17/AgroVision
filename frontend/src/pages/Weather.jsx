import React, { useMemo } from "react";
import { CloudSun, RefreshCw, AlertTriangle } from "lucide-react";

import AdvisoryCard from "../components/weather/AdvisoryCard";
import AlertsSection from "../components/weather/AlertsSection";
import CurrentWeatherCard from "../components/weather/CurrentWeatherCard";
import ForecastSection from "../components/weather/ForecastSection";
import WeatherDashboardSkeleton from "../components/weather/WeatherDashboardSkeleton";
import { useLiveLocation } from "../hooks/useLiveLocation";
import { useWeatherAnalysis } from "../hooks/useWeatherAnalysis";

const DUMMY_FORECAST = [
  { day: "Mon", condition: "rain", high: 30, low: 24, rainProbability: 72 },
  { day: "Tue", condition: "storm", high: 28, low: 23, rainProbability: 84 },
  { day: "Wed", condition: "cloud", high: 27, low: 22, rainProbability: 56 },
  { day: "Thu", condition: "sun-cloud", high: 31, low: 24, rainProbability: 34 },
  { day: "Fri", condition: "sun", high: 33, low: 25, rainProbability: 18 },
  { day: "Sat", condition: "sun-cloud", high: 32, low: 25, rainProbability: 22 },
  { day: "Sun", condition: "rain", high: 29, low: 23, rainProbability: 66 }
];

const Weather = () => {
  const liveLocation = useLiveLocation();

  const activeLocation = useMemo(() => {
    return {
      district: liveLocation.district || "Ludhiana",
      state: liveLocation.state || "Punjab"
    };
  }, [liveLocation.district, liveLocation.state]);

  const { weather, loading, error, refreshing, fetchedAt, refetch } = useWeatherAnalysis(activeLocation);

  // Dynamic farming advisory calculation based on risk level and suitable crops
  const dynamicAdvisory = useMemo(() => {
    if (!weather) return "";

    const cropsList = weather.suitableCrops?.length > 0 
      ? weather.suitableCrops.join(", ")
      : "general seasonal crops";

    const risk = String(weather.riskLevel).toLowerCase();
    
    if (risk === "low") {
      return `Weather conditions are excellent for farming. General risk is Low. Soil moisture and temperatures are ideal for planting and managing suitable crops: ${cropsList}. No severe weather warnings are active.`;
    }
    
    if (risk === "medium") {
      return `Moderate risk conditions. Monitor wind speed and humidity levels closely before spraying or applying fertilizer. Recommended resilient crops: ${cropsList}.`;
    }
    
    if (risk === "high") {
      return `High risk conditions detected. Extreme weather parameters might affect crop health. Take protective actions immediately. Suitable resilient crops to consider: ${cropsList}.`;
    }

    return `Seasonal farm advisory: Keep fields monitored and coordinate irrigation schedules. Highly suitable crops for current profile: ${cropsList}.`;
  }, [weather]);

  // Dynamic weather alerts based on current wind speed/humidity/risk
  const dynamicAlerts = useMemo(() => {
    if (!weather) return [];
    
    const alerts = [];
    const wind = Number(weather.windSpeed) || 0;
    const hum = Number(weather.humidity) || 0;
    const risk = String(weather.riskLevel).toLowerCase();

    if (wind > 15) {
      alerts.push({
        id: "wind-alert",
        severity: "medium",
        title: "Strong Gusts Warning",
        description: `Current wind speeds are elevated at ${wind} km/h. Secure young saplings and temporary covers.`
      });
    }

    if (hum > 75) {
      alerts.push({
        id: "humidity-alert",
        severity: "medium",
        title: "High Humidity Alert",
        description: `Relative humidity is high at ${hum}%. This increases fungal disease risk. Apply neem pesticides preemptively.`
      });
    }

    if (risk === "high") {
      alerts.push({
        id: "general-high-risk",
        severity: "high",
        title: "Critical Weather Alert",
        description: "The AI agent has flagged overall conditions as High Risk. Check moisture and soil drainage boards immediately."
      });
    }

    // Default warning so alerts isn't empty
    if (alerts.length === 0) {
      alerts.push({
        id: "safe-alert",
        severity: "low",
        title: "Normal Field Conditions",
        description: "No immediate structural or climatic hazards flagged for your location. Proceed with scheduled agricultural operations."
      });
    }

    return alerts;
  }, [weather]);

  if (loading && !weather) {
    return <WeatherDashboardSkeleton />;
  }

  // Format weather object for CurrentWeatherCard
  const formattedCurrent = weather
    ? {
        temperature: weather.temperature,
        humidity: weather.humidity,
        windSpeed: weather.windSpeed,
        weatherScore: weather.weatherScore,
        riskLevel: weather.riskLevel,
        // Mock rain probability from humidity
        rainProbability: Math.min(95, Math.round(weather.humidity * 0.8))
      }
    : null;

  const formattedLastUpdated = fetchedAt
    ? `Last Updated: ${new Date(fetchedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
    : `Live feed from ${activeLocation.district}`;

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-8">
      {/* Header card */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 mb-1 flex items-center gap-2">
              <CloudSun className="text-blue-500 w-8 h-8" /> Weather Dashboard
            </h1>
            <p className="text-gray-500 text-sm">
              Live coordinates: <span className="font-bold text-gray-700">{activeLocation.district}, {activeLocation.state}</span>. Monitor field conditions and timing details.
            </p>
          </div>
          <button 
            onClick={refetch}
            disabled={refreshing || loading}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-sm font-semibold transition-colors cursor-pointer self-start md:self-auto disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
            {refreshing ? "Refreshing..." : "Refresh Live Data"}
          </button>
        </div>
      </div>

      {error && !weather ? (
        <div className="bg-white rounded-3xl p-12 shadow-sm border border-gray-100 text-center flex flex-col items-center justify-center min-h-[300px]">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-4">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Weather analysis failed</h2>
          <p className="text-gray-500 text-sm max-w-md mb-6">{error}</p>
          <button
            onClick={refetch}
            className="px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl shadow-md transition-all flex items-center gap-2 text-sm cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" /> Retry Connection
          </button>
        </div>
      ) : !weather ? (
        <div className="bg-white rounded-3xl p-12 shadow-sm border border-gray-100 text-center flex flex-col items-center justify-center min-h-[300px]">
          <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-4">
            <CloudSun className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">No weather data found</h2>
          <p className="text-gray-500 text-sm max-w-md mb-6">No reports generated for {activeLocation.district}. Try re-establishing the network links.</p>
          <button
            onClick={refetch}
            className="px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl shadow-md transition-all flex items-center gap-2 text-sm cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" /> Retry
          </button>
        </div>
      ) : (
        <>
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-sm flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
              <span>Update failed: {error}. Displaying last successfully retrieved weather data.</span>
            </div>
          )}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2">
              <CurrentWeatherCard
                current={formattedCurrent}
                lastUpdated={formattedLastUpdated}
              />
            </div>

            <div className="space-y-6">
              <AdvisoryCard advisory={dynamicAdvisory} />
              <AlertsSection alerts={dynamicAlerts} />
            </div>
          </div>

          <ForecastSection forecast={DUMMY_FORECAST} />
        </>
      )}
    </div>
  );
};

export default Weather;
