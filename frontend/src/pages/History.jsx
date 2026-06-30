import React, { useEffect, useState } from "react";
import { Calendar, MapPin, Sprout, TrendingUp, ArrowRight, ClipboardList, Loader2 } from "lucide-react";
import { Link, useParams } from "react-router-dom";

import { 
  fetchRecommendationHistoryById,
  fetchRecommendationHistory
} from "../services/recommendationHistoryService";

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
    month: "long",
    year: "numeric"
  });
};

const normalizeList = (value) => {
  if (Array.isArray(value)) {
    return value.filter(Boolean);
  }

  if (typeof value === "string" && value.trim()) {
    return [value.trim()];
  }

  return [];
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

export default function History() {
  const { id } = useParams();
  const [record, setRecord] = useState(null);
  const [historyList, setHistoryList] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      setStatus("loading");

      try {
        if (id) {
          const data = await fetchRecommendationHistoryById(id);
          if (isMounted) {
            setRecord(data);
            setStatus("success");
          }
        } else {
          const data = await fetchRecommendationHistory();
          if (isMounted) {
            setHistoryList(data || []);
            setStatus("success");
          }
        }
      } catch {
        if (isMounted) {
          setStatus("error");
        }
      }
    };

    loadData();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (!id) {
    if (status === "loading") {
      return (
        <div className="max-w-4xl mx-auto p-4 md:p-6 flex items-center justify-center min-h-[300px]">
          <Loader2 className="w-8 h-8 animate-spin text-green-600" />
        </div>
      );
    }

    if (status === "error") {
      return (
        <div className="max-w-4xl mx-auto p-4 md:p-6">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-3">Recommendation History</h1>
            <p className="text-gray-500">Unable to load recommendation history.</p>
          </div>
        </div>
      );
    }

    return (
      <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h1 className="text-2xl font-bold text-gray-900 mb-1 flex items-center gap-2">
            <ClipboardList className="text-green-600 w-7 h-7" /> Recommendation History
          </h1>
          <p className="text-gray-500 text-sm">
            Access and review all your past AI-driven crop recommendation reports.
          </p>
        </div>

        {historyList.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 shadow-sm border border-gray-100 text-center flex flex-col items-center justify-center">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-4">
              <Sprout className="w-8 h-8 text-green-500" />
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">No recommendations yet</h3>
            <p className="text-gray-500 text-sm max-w-md mb-6">
              You haven't generated any crop recommendations yet. Fill out the details to get started.
            </p>
            <Link to="/recommendation" className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium">
              <Sprout className="w-4 h-4" /> Generate Recommendation
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {historyList.map((item) => (
              <div key={item.id} className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4 min-w-0">
                  <div className="w-12 h-12 bg-yellow-50 text-yellow-700 rounded-xl flex items-center justify-center shrink-0 text-sm font-bold">
                    {getCropBadge(item.recommended_crop)}
                  </div>
                  <div className="min-w-0 space-y-1">
                    <h3 className="font-bold text-gray-800 truncate">{item.recommended_crop || "N/A"}</h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {item.district}, {item.state}</span>
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {formatDate(item.created_at)}</span>
                      <span>📐 {item.farm_size} Acres</span>
                    </div>
                    <div className="flex gap-2 text-[10px] font-semibold pt-1">
                      <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">Soil: {item.soil_type}</span>
                      <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">Water: {item.water_availability}</span>
                      {item.confidence !== null && (
                        <span className="bg-green-50 text-green-700 px-2 py-0.5 rounded-full">{Math.round(item.confidence)}% Confidence</span>
                      )}
                    </div>
                  </div>
                </div>
                <Link to={`/history/${item.id}`} className="shrink-0 inline-flex items-center gap-2 px-4 py-2 border border-gray-200 hover:border-green-500 hover:text-green-600 text-gray-600 text-sm font-medium rounded-xl transition-all">
                  View Report <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (status === "loading") {
    return (
      <div className="max-w-4xl mx-auto p-4 md:p-6">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 animate-pulse">
          <div className="h-8 w-52 bg-gray-100 rounded-full mb-6" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[0, 1, 2, 3].map((item) => (
              <div key={item} className="h-24 bg-gray-100 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (status === "error" || !record) {
    return (
      <div className="max-w-4xl mx-auto p-4 md:p-6">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-3">Recommendation Report</h1>
          <p className="text-gray-500">Unable to load this recommendation report.</p>
        </div>
      </div>
    );
  }

  const recommendation = record.recommendation || {};
  const reasons = normalizeList(recommendation.reason || recommendation.reasons);
  const risks = normalizeList(recommendation.risks);
  const advice = normalizeList(recommendation.farmer_advice || recommendation.advice);

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Recommendation Report</h1>
        <p className="text-gray-500">Detailed view for recommendation #{record.id}</p>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">
            <div className="text-sm text-gray-500 mb-1">Top Recommended Crop</div>
            <div className="text-lg font-semibold text-gray-900">{record.recommended_crop || "N/A"}</div>
          </div>
          <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">
            <div className="text-sm text-gray-500 mb-1">Confidence</div>
            <div className="text-lg font-semibold text-gray-900">{record.confidence !== null && record.confidence !== undefined ? `${Math.round(Number(record.confidence))}%` : "N/A"}</div>
          </div>
          <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">
            <div className="text-sm text-gray-500 mb-1 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-green-600" /> Expected Profitability
            </div>
            <div className="text-lg font-semibold text-gray-900">{record.expected_profitability || "N/A"}</div>
          </div>
          <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">
            <div className="text-sm text-gray-500 mb-1 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-gray-400" /> Location
            </div>
            <div className="text-lg font-semibold text-gray-900">{record.district}, {record.state}</div>
          </div>
          <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 md:col-span-2">
            <div className="text-sm text-gray-500 mb-1 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-gray-400" /> Recommendation Date
            </div>
            <div className="text-lg font-semibold text-gray-900">{formatDate(record.created_at)}</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Reasons</h2>
          <ul className="space-y-3 text-sm text-gray-600">
            {reasons.length > 0 ? reasons.map((reason, index) => (
              <li key={index}>{reason}</li>
            )) : <li>No reasons available.</li>}
          </ul>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Risks</h2>
          <ul className="space-y-3 text-sm text-gray-600">
            {risks.length > 0 ? risks.map((risk, index) => (
              <li key={index}>{risk}</li>
            )) : <li>No risks available.</li>}
          </ul>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Farmer Advice</h2>
        <ul className="space-y-3 text-sm text-gray-600">
          {advice.length > 0 ? advice.map((item, index) => (
            <li key={index}>{item}</li>
          )) : <li>No advice available.</li>}
        </ul>
      </div>
    </div>
  );
}
