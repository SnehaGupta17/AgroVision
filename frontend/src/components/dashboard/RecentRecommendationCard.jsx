import React from "react";
import { ArrowRight, Calendar, MapPin, Sprout, TrendingUp, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";

import { useRecentRecommendation } from "../../hooks/useRecentRecommendation";

const formatDate = (value) => {
  if (!value) {
    return "N/A";
  }

  const parsedDate = new Date(value);

  if (Number.isNaN(parsedDate.getTime())) {
    return "N/A";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
};

const getCropBadge = (cropName) => {
  if (!cropName || typeof cropName !== "string") {
    return "CR";
  }
  return cropName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "CR";
};

const formatConfidence = (value) => {
  if (value === undefined || value === null || Number.isNaN(Number(value))) {
    return "N/A";
  }

  return `${Math.round(Number(value))}%`;
};

const RecentRecommendationSkeleton = () => (
  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 animate-pulse">
    <div className="flex justify-between items-center mb-4">
      <div className="h-6 w-44 bg-gray-100 rounded-full" />
      <div className="h-4 w-16 bg-gray-100 rounded-full" />
    </div>
    <div className="p-4 rounded-xl border border-gray-100 bg-gray-50 flex items-start gap-4">
      <div className="w-12 h-12 rounded-xl bg-gray-100 shrink-0" />
      <div className="flex-1 space-y-3">
        <div className="h-5 w-40 bg-gray-100 rounded-full" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[0, 1, 2, 3, 4].map((item) => (
            <div key={item} className="space-y-2">
              <div className="h-3 w-24 bg-gray-100 rounded-full" />
              <div className="h-4 w-28 bg-gray-100 rounded-full" />
            </div>
          ))}
        </div>
        <div className="h-9 w-32 bg-gray-100 rounded-lg" />
      </div>
    </div>
  </div>
);

const RecentRecommendationCard = () => {
  const { recommendation, isLoading, refreshing, fetchedAt, isEmpty, isError, refetch } = useRecentRecommendation();

  const formattedLastUpdated = fetchedAt
    ? `Last Updated: ${new Date(fetchedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
    : "Live";

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-gray-800">Recent Recommendation</h2>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${isError ? "bg-red-50 text-red-600" : "bg-green-50 text-green-600"}`}>
            {isError ? "Update failed" : formattedLastUpdated}
          </span>
          <button
            onClick={refetch}
            disabled={refreshing || isLoading}
            className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50"
            title="Refresh recent recommendation"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin text-green-600" : ""}`} />
          </button>
          <Link to="/history" className="text-sm text-green-600 hover:text-green-700 font-medium ml-1">View All</Link>
        </div>
      </div>

      {isLoading && !recommendation ? (
        <RecentRecommendationSkeleton />
      ) : isError && !recommendation ? (
        <div className="p-4 rounded-xl border border-red-100 bg-red-50 text-sm text-red-700">
          Unable to load recent recommendation.
        </div>
      ) : isEmpty ? (
        <div className="p-5 rounded-xl border border-gray-100 bg-gray-50 text-center space-y-4">
          <p className="text-sm text-gray-500">No recommendations generated yet.</p>
          <Link to="/recommendation" className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium">
            <Sprout className="w-4 h-4" /> Generate Recommendation
          </Link>
        </div>
      ) : (
        <div className="p-4 rounded-xl border border-gray-100 bg-gray-50 flex items-start gap-4">
          <div className="w-12 h-12 bg-yellow-100 text-yellow-700 rounded-xl flex items-center justify-center shrink-0 text-sm font-bold">
            {getCropBadge(recommendation?.recommended_crop)}
          </div>

          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">
                  {recommendation?.recommended_crop || "Not available"}
                </h3>
                <div className="text-xs text-gray-500 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  {recommendation?.district || "N/A"}, {recommendation?.state || "N/A"}
                </div>
              </div>

              <div className="text-xs font-medium px-2.5 py-1 bg-green-50 text-green-700 rounded-full self-start">
                {formatConfidence(recommendation?.confidence)} Confidence
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              <div className="text-sm">
                <div className="text-gray-500">Top Recommended Crop</div>
                <div className="font-medium text-gray-800">{recommendation?.recommended_crop || "N/A"}</div>
              </div>
              <div className="text-sm">
                <div className="text-gray-500 flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-green-600" /> Expected Profitability
                </div>
                <div className="font-medium text-gray-800">{recommendation?.expected_profitability || "N/A"}</div>
              </div>
              <div className="text-sm">
                <div className="text-gray-500">District</div>
                <div className="font-medium text-gray-800">{recommendation?.district || "N/A"}</div>
              </div>
              <div className="text-sm">
                <div className="text-gray-500">State</div>
                <div className="font-medium text-gray-800">{recommendation?.state || "N/A"}</div>
              </div>
              <div className="text-sm sm:col-span-2">
                <div className="text-gray-500 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-gray-400" /> Recommendation Date
                </div>
                <div className="font-medium text-gray-800">{formatDate(recommendation?.created_at)}</div>
              </div>
            </div>

            <Link to={`/history/${recommendation?.id}`} className="inline-flex items-center gap-2 text-sm font-medium text-green-600 hover:text-green-700">
              View Report <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecentRecommendationCard;
