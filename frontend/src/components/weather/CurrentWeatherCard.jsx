import React from "react";
import {
  Activity,
  CloudRain,
  Droplets,
  Gauge,
  ShieldAlert,
  Wind
} from "lucide-react";

const METRICS = [
  {
    key: "humidity",
    label: "Humidity",
    suffix: "%",
    icon: Droplets,
    iconClassName: "text-blue-600"
  },
  {
    key: "windSpeed",
    label: "Wind Speed",
    suffix: " km/h",
    icon: Wind,
    iconClassName: "text-teal-600"
  },
  {
    key: "rainProbability",
    label: "Rain Probability",
    suffix: "%",
    icon: CloudRain,
    iconClassName: "text-indigo-600"
  },
  {
    key: "weatherScore",
    label: "Weather Score",
    suffix: "",
    icon: Gauge,
    iconClassName: "text-green-600"
  }
];

const getRiskStyles = (riskLevel = "") => {
  const normalized = String(riskLevel).toLowerCase();

  if (normalized === "low") {
    return "bg-green-50 text-green-700";
  }

  if (normalized === "medium") {
    return "bg-orange-50 text-orange-700";
  }

  if (normalized === "high") {
    return "bg-red-50 text-red-700";
  }

  return "bg-gray-100 text-gray-600";
};

const CurrentWeatherCard = ({ current, lastUpdated }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
        <div>
          <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <Activity className="w-5 h-5 text-[#2E7D32]" /> Current Weather
          </h2>
          <p className="text-sm text-gray-500 mt-1">{lastUpdated}</p>
        </div>

        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${getRiskStyles(current?.riskLevel)}`}>
          <ShieldAlert className="w-4 h-4" />
          Risk Level: {current?.riskLevel || "Unknown"}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center gap-6 mb-6">
        <div className="flex items-end gap-3">
          <div className="text-6xl font-light text-gray-900 leading-none">
            {current?.temperature ?? "--"}
            <span className="text-3xl align-top">{"\u00B0C"}</span>
          </div>
        </div>

        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {METRICS.map((metric) => {
            const Icon = metric.icon;

            return (
              <div
                key={metric.key}
                className="rounded-xl bg-gray-50 border border-gray-100 p-4"
              >
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                  <Icon className={`w-4 h-4 ${metric.iconClassName}`} />
                  {metric.label}
                </div>
                <div className="text-2xl font-bold text-gray-900">
                  {current?.[metric.key] ?? "--"}
                  {metric.suffix}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CurrentWeatherCard;
