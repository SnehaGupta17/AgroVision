import React from "react";
import {
  Cloud,
  CloudLightning,
  CloudRain,
  CloudSun,
  Sun
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

const CONDITION_ICONS = {
  cloud: Cloud,
  rain: CloudRain,
  storm: CloudLightning,
  sun: Sun,
  "sun-cloud": CloudSun
};

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) {
    return null;
  }

  const forecast = payload[0]?.payload;

  return (
    <div className="bg-white border border-gray-100 shadow-lg rounded-xl px-3 py-2 text-sm">
      <div className="font-semibold text-gray-900">{label}</div>
      <div className="text-gray-600">High: {forecast.high}{"\u00B0C"}</div>
      <div className="text-gray-600">Low: {forecast.low}{"\u00B0C"}</div>
      <div className="text-gray-600">Rain: {forecast.rainProbability}%</div>
    </div>
  );
};

const ForecastSection = ({ forecast }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="mb-5">
        <h2 className="text-lg font-bold text-gray-800">7-Day Weather Forecast</h2>
        <p className="text-sm text-gray-500 mt-1">
          Temperature trend and rainfall outlook for the coming week.
        </p>
      </div>

      <div className="h-64 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={forecast}>
            <defs>
              <linearGradient id="forecastHigh" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4CAF50" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#4CAF50" stopOpacity={0.04} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
            <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: "#6B7280", fontSize: 12 }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fill: "#6B7280", fontSize: 12 }} width={36} />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="high"
              stroke="#2E7D32"
              strokeWidth={3}
              fill="url(#forecastHigh)"
            />
            <Area
              type="monotone"
              dataKey="low"
              stroke="#9CA3AF"
              strokeWidth={2}
              fillOpacity={0}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-7 gap-3">
        {forecast.map((day) => {
          const Icon = CONDITION_ICONS[day.condition] || CloudSun;

          return (
            <div
              key={day.day}
              className="rounded-xl border border-gray-100 bg-gray-50 p-4 text-center hover:bg-white transition-colors"
            >
              <div className="text-sm font-semibold text-gray-800 mb-3">{day.day}</div>
              <Icon className="w-6 h-6 mx-auto text-blue-500 mb-3" />
              <div className="text-base font-bold text-gray-900">{day.high}{"\u00B0"}</div>
              <div className="text-sm text-gray-500">{day.low}{"\u00B0"}</div>
              <div className="text-xs text-gray-500 mt-2">{day.rainProbability}% rain</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ForecastSection;
