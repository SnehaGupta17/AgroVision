import React from "react";
import {
  ChartColumnIncreasing,
  ClipboardList,
  Sprout,
  Tractor,
  RefreshCw
} from "lucide-react";

import { useDashboardStats } from "../../hooks/useDashboardStats";

const STAT_CARD_CONFIG = [
  {
    key: "totalRecommendations",
    title: "Total Recommendations",
    icon: ClipboardList,
    iconClassName: "text-blue-600 bg-blue-50",
    subtitle: "Generated recommendations",
    formatValue: (value) => value
  },
  {
    key: "mostRecommendedCrop",
    title: "Most Recommended Crop",
    icon: Sprout,
    iconClassName: "text-green-600 bg-green-50",
    subtitle: (stats) => `${stats.mostRecommendedCropCount} recommendations`,
    formatValue: (value) => value
  },
  {
    key: "averageConfidence",
    title: "Average Confidence",
    icon: ChartColumnIncreasing,
    iconClassName: "text-orange-600 bg-orange-50",
    subtitle: "Based on all recommendations",
    formatValue: (value) => `${value}%`
  },
  {
    key: "averageFarmSize",
    title: "Average Farm Size",
    icon: Tractor,
    iconClassName: "text-purple-600 bg-purple-50",
    subtitle: "Across all farmers",
    formatValue: (value) => `${value} Acres`
  }
];

const DashboardStatsSkeleton = () => (
  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow animate-pulse">
    <div className="flex justify-between items-center mb-4">
      <div className="h-6 w-40 bg-gray-100 rounded-full" />
      <div className="h-6 w-20 bg-gray-100 rounded-full" />
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {[0, 1, 2, 3].map((item) => (
        <div key={item} className="rounded-xl border border-gray-100 bg-gray-50 p-4 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-gray-100" />
          <div className="h-3 w-28 bg-gray-100 rounded-full" />
          <div className="h-7 w-24 bg-gray-100 rounded-full" />
          <div className="h-3 w-32 bg-gray-100 rounded-full" />
        </div>
      ))}
    </div>
  </div>
);

const DashboardStats = () => {
  const { stats, isLoading, refreshing, fetchedAt, isError, isEmpty, refetch } = useDashboardStats();

  if (isLoading && !stats) {
    return <DashboardStatsSkeleton />;
  }

  const formattedLastUpdated = fetchedAt
    ? `Last Updated: ${new Date(fetchedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
    : "Live Data";

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-gray-800">Dashboard Statistics</h2>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${isError ? "bg-red-50 text-red-600" : "bg-green-50 text-green-600"}`}>
            {isError ? "Update failed" : formattedLastUpdated}
          </span>
          <button
            onClick={refetch}
            disabled={refreshing || isLoading}
            className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50"
            title="Refresh statistics"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin text-green-600" : ""}`} />
          </button>
        </div>
      </div>

      {isError && !stats ? (
        <div className="min-h-[220px] flex items-center justify-center text-sm font-medium text-gray-500 text-center">
          Unable to load dashboard statistics.
        </div>
      ) : isEmpty ? (
        <div className="min-h-[220px] flex items-center justify-center text-sm font-medium text-gray-500 text-center">
          No recommendation data available.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {STAT_CARD_CONFIG.map((card) => {
            const Icon = card.icon;
            const subtitle =
              typeof card.subtitle === "function"
                ? card.subtitle(stats)
                : card.subtitle;

            return (
              <div
                key={card.key}
                className="rounded-xl border border-gray-100 bg-gray-50 p-4 hover:bg-white transition-colors"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${card.iconClassName}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-sm text-gray-500 mb-1">{card.title}</div>
                <div className="text-2xl font-bold text-gray-900 leading-tight mb-1">
                  {card.formatValue(stats?.[card.key])}
                </div>
                <div className="text-xs text-gray-500">{subtitle}</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default DashboardStats;
