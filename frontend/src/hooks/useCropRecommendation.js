import { useState, useCallback } from "react";
import { toast } from "react-hot-toast";

import { generateCropRecommendation } from "../services/recommendationService";
import { normalizeRecommendationResponse } from "../utils/recommendation";
import { clearApiCache } from "../services/api";

const sessionCache = new Map();

const buildOfflineRecommendation = (formData) => {
  const soilType = String(formData.soilType || "").toLowerCase();
  const water = String(formData.waterAvailability || "").toLowerCase();
  const soilScore = Number(formData.soilCardData?.analysis?.soil_health_score) || 74;

  let crops = [
    { rank: 1, crop: "Maize", confidence: 82, expected_profitability: "Medium" },
    { rank: 2, crop: "Soybean", confidence: 78, expected_profitability: "Medium" },
    { rank: 3, crop: "Groundnut", confidence: 72, expected_profitability: "Medium" }
  ];

  if (soilType.includes("black")) {
    crops = [
      { rank: 1, crop: "Cotton", confidence: 86, expected_profitability: "High" },
      { rank: 2, crop: "Soybean", confidence: 81, expected_profitability: "Medium" },
      { rank: 3, crop: "Sorghum", confidence: 76, expected_profitability: "Medium" }
    ];
  } else if (soilType.includes("laterite") || soilType.includes("red")) {
    crops = [
      { rank: 1, crop: "Groundnut", confidence: 84, expected_profitability: "Medium" },
      { rank: 2, crop: "Millet", confidence: 79, expected_profitability: "Medium" },
      { rank: 3, crop: "Pulses", confidence: 74, expected_profitability: "Medium" }
    ];
  } else if (soilType.includes("alluvial")) {
    crops = [
      { rank: 1, crop: "Wheat", confidence: 86, expected_profitability: "High" },
      { rank: 2, crop: "Rice", confidence: 80, expected_profitability: water.includes("canal") ? "High" : "Medium" },
      { rank: 3, crop: "Maize", confidence: 77, expected_profitability: "Medium" }
    ];
  }

  return {
    recommended_crops: crops,
    farm_health_score: soilScore,
    reason: [
      "Generated with local fallback because the backend service is unavailable.",
      `Soil type was considered as ${formData.soilType || "not specified"}.`,
      formData.soilCardData ? "Uploaded soil card values were included." : "Farm profile values were used."
    ],
    risks: [
      "Confirm this recommendation with live weather and market data when the backend is available."
    ],
    farmer_advice: [
      "Use this as a temporary planning estimate and regenerate once the API is running."
    ]
  };
};

const saveOfflineHistory = (formData, recommendationData) => {
  try {
    const raw = localStorage.getItem("agrovision_recommendation_history");
    const records = raw ? JSON.parse(raw) : [];
    const recommendedCrop = recommendationData.recommended_crops?.[0];
    const nextRecord = {
      id: Date.now(),
      created_at: new Date().toISOString(),
      state: formData.state,
      district: formData.district,
      farm_size: Number(formData.farmSize),
      soil_type: formData.soilType,
      water_availability: formData.waterAvailability,
      recommended_crop: recommendedCrop?.crop || "N/A",
      confidence: recommendedCrop?.confidence || 0,
      expected_profitability: recommendedCrop?.expected_profitability || "N/A",
      recommendation: recommendationData
    };

    localStorage.setItem(
      "agrovision_recommendation_history",
      JSON.stringify([nextRecord, ...(Array.isArray(records) ? records : [])].slice(0, 25))
    );
  } catch (cacheErr) {
    console.error("Error saving offline recommendation history:", cacheErr);
  }
};

export const useCropRecommendation = () => {
  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateRecommendation = useCallback(async (formData, forceRegenerate = false) => {
    const cacheKey = JSON.stringify({
      state: String(formData.state || "").toLowerCase().trim(),
      district: String(formData.district || "").toLowerCase().trim(),
      farm_size: Number(formData.farmSize || 0),
      soil_type: String(formData.soilType || "").toLowerCase().trim(),
      water_availability: String(formData.waterAvailability || "").toLowerCase().trim(),
      soil_card_data: formData.soilCardData || null
    });

    if (!forceRegenerate && sessionCache.has(cacheKey)) {
      const cachedVal = sessionCache.get(cacheKey);
      setRecommendation(cachedVal);
      return cachedVal;
    }

    setLoading(true);

    try {
      const payload = {
        district: formData.district,
        state: formData.state,
        farm_size: Number(formData.farmSize),
        soil_type: formData.soilType,
        water_availability: formData.waterAvailability,
        soil_card_data: formData.soilCardData || null
      };

      const data = await generateCropRecommendation(payload);
      const normalized = normalizeRecommendationResponse({
        ...data,
        district: formData.district,
        state: formData.state
      });

      // Clear recommendation caches so history and recent recommendation lists reload
      try {
        localStorage.removeItem("recent_recommendation_data");
        clearApiCache();
      } catch (cacheErr) {
        console.error("Error clearing recommendation cache:", cacheErr);
      }

      sessionCache.set(cacheKey, normalized);
      setRecommendation(normalized);
      return normalized;
    } catch (error) {
      const fallbackData = buildOfflineRecommendation(formData);
      const normalized = normalizeRecommendationResponse({
        ...fallbackData,
        district: formData.district,
        state: formData.state
      });

      saveOfflineHistory(formData, fallbackData);
      sessionCache.set(cacheKey, normalized);
      setRecommendation(normalized);
      toast.success("Backend unavailable. Generated an offline recommendation.");
      return normalized;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    generateRecommendation,
    loading,
    recommendation
  };
};

