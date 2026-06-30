import React from "react";
import { Activity, CloudSun, Droplets, RefreshCw, TriangleAlert, Wind } from "lucide-react";

import { useWeatherAnalysis } from "../../hooks/useWeatherAnalysis";

const METRIC_ITEMS = [
  {
    key: "humidity",
    label: "Humidity",
    suffix: "%",
    icon: Droplets,
    iconClassName: "text-blue-100 fill-blue-500"
  },
  {
    key: "windSpeed",
    label: "Wind Speed",
    suffix: " km/h",
    icon: Wind,
    iconClassName: "text-teal-100 fill-teal-500"
  }
];

const DEFAULT_LOCATION = {
  district: "Ludhiana",
  state: "Punjab"
};

const formatMetricValue = (value, suffix = "") => {
  if (value === undefined || value === null || Number.isNaN(Number(value))) {
    return "N/A";
  }

  return `${value}${suffix}`;
};

const getRiskStyles = (riskLevel = "") => {
  const normalizedRisk = String(riskLevel).toLowerCase();

  if (normalizedRisk === "low") {
    return "bg-green-50 text-green-600";
  }

  if (normalizedRisk === "medium") {
    return "bg-orange-50 text-orange-600";
  }

  if (normalizedRisk === "high") {
    return "bg-red-50 text-red-600";
  }

  return "bg-gray-100 text-gray-600";
};

const WeatherCardSkeleton = () => (
  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow animate-pulse">
    <div className="flex justify-between items-center mb-4">
      <div className="h-6 w-32 bg-gray-100 rounded-full" />
      <div className="h-6 w-24 bg-gray-100 rounded-full" />
    </div>
    <div className="flex items-center gap-6">
      <div className="h-14 w-24 bg-gray-100 rounded-xl" />
      <div className="space-y-2 flex-1">
        <div className="h-4 w-32 bg-gray-100 rounded-full" />
        <div className="h-4 w-28 bg-gray-100 rounded-full" />
      </div>
    </div>
    <div className="grid grid-cols-2 gap-4 mt-6">
      {[0, 1].map((item) => (
        <div key={item} className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gray-100" />
          <div className="space-y-2">
            <div className="h-3 w-16 bg-gray-100 rounded-full" />
            <div className="h-4 w-14 bg-gray-100 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const WeatherCard = ({
  district = DEFAULT_LOCATION.district,
  state = DEFAULT_LOCATION.state
}) => {
  const { weather, loading, error, refreshing, fetchedAt, refetch } = useWeatherAnalysis({ district, state });

  if (loading && !weather) {
    return <WeatherCardSkeleton />;
  }

  const formattedLastUpdated = fetchedAt
    ? `Last Updated: ${new Date(fetchedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
    : "Updated just now";

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
          <CloudSun className="w-5 h-5 text-blue-500" /> Live Weather
        </h2>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${error ? "bg-red-50 text-red-600" : "bg-green-50 text-green-600"}`}>
            {error ? "Update failed" : formattedLastUpdated}
          </span>
          <button
            onClick={refetch}
            disabled={refreshing || loading}
            className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50"
            title="Refresh weather data"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin text-blue-500" : ""}`} />
          </button>
        </div>
      </div>

      {error && !weather ? (
        <div className="min-h-[168px] flex items-center justify-center text-sm font-medium text-gray-500">
          Unable to fetch weather data.
        </div>
      ) : (
        <>
          <div className="flex items-center gap-6">
            <div className="text-5xl font-light text-gray-800">
              {formatMetricValue(weather?.temperature, "\u00B0C")}
            </div>
            <div className="space-y-2">
              <div className="text-gray-600 font-medium flex items-center gap-2">
                <Activity className="w-4 h-4 text-green-600" />
                Weather Score: {formatMetricValue(weather?.weatherScore)}
              </div>
              <div className="text-sm text-gray-500 flex items-center gap-2">
                <TriangleAlert className="w-4 h-4 text-orange-500" />
                Risk Level:
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getRiskStyles(weather?.riskLevel)}`}>
                  {weather?.riskLevel || "Unknown"}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6">
            {METRIC_ITEMS.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.key} className="flex items-center gap-3">
                  <Icon className={`w-8 h-8 ${item.iconClassName}`} />
                  <div>
                    <div className="text-sm text-gray-500">{item.label}</div>
                    <div className="font-semibold text-gray-800">
                      {formatMetricValue(weather?.[item.key], item.suffix)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

export default WeatherCard;
