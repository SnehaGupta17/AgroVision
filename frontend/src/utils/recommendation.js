const DEFAULT_RESULTS = {
  score: 0,
  scoreLabel: "Awaiting analysis",
  crops: [],
  reasons: ["The AI recommendation response did not include detailed reasoning."],
  risks: ["No specific risks were returned by the AI recommendation service."],
  advice: "No farmer advice available yet."
};

const toTitleCase = (value = "") =>
  value
    .split(/[\s_-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(" ");

const normalizeList = (value) => {
  if (Array.isArray(value)) {
    return value.filter(Boolean).map((item) => String(item));
  }

  if (typeof value === "string" && value.trim()) {
    return [value.trim()];
  }

  return [];
};

const getRiskLevel = (crop = {}) => {
  const directRisk = crop.risk_level || crop.risk;
  if (directRisk) {
    return String(directRisk);
  }

  const profitability = String(
    crop.expected_profitability || crop.profitability || ""
  ).toLowerCase();

  if (profitability === "high") {
    return "Low";
  }

  if (profitability === "medium") {
    return "Medium";
  }

  return "High";
};

const getProfitabilityLabel = (crop = {}) => {
  const value = crop.expected_profitability || crop.profitability;
  if (!value) {
    return "Not specified";
  }

  return String(value);
};

const getScoreLabel = (score) => {
  if (score >= 80) {
    return "Excellent conditions for farming";
  }

  if (score >= 65) {
    return "Good conditions with manageable risks";
  }

  if (score >= 50) {
    return "Moderate conditions requiring planning";
  }

  return "Challenging conditions to monitor closely";
};

export const normalizeRecommendationResponse = (data) => {
  if (!data || typeof data !== "object") {
    return DEFAULT_RESULTS;
  }

  const recommendedCrops = Array.isArray(data.recommended_crops)
    ? data.recommended_crops.slice(0, 3)
    : [];

  const crops = recommendedCrops.map((crop, index) => {
    const confidence = Number(crop.confidence) || 0;

    return {
      id: crop.rank || index + 1,
      name: crop.crop || crop.name || `Crop ${index + 1}`,
      confidence,
      profitability: getProfitabilityLabel(crop),
      risk: getRiskLevel(crop)
    };
  });

  const derivedScore =
    Number(data.farm_health_score) ||
    Number(data.health_score) ||
    (crops.length
      ? Math.round(
          crops.reduce((total, crop) => total + crop.confidence, 0) / crops.length
        )
      : 0);

  const reasons = normalizeList(data.reasons || data.reason);
  const risks = normalizeList(data.risks);
  const adviceList = normalizeList(data.farmer_advice || data.advice);

  return {
    score: derivedScore,
    scoreLabel: getScoreLabel(derivedScore),
    crops,
    reasons: reasons.length ? reasons : DEFAULT_RESULTS.reasons,
    risks: risks.length ? risks : DEFAULT_RESULTS.risks,
    advice: adviceList.length
      ? adviceList.join(" ")
      : typeof data.raw_response === "string" && data.raw_response.trim()
        ? data.raw_response.trim()
        : DEFAULT_RESULTS.advice,
    rawResponse: typeof data.raw_response === "string" ? data.raw_response : "",
    locationLabel: [toTitleCase(data.district), toTitleCase(data.state)]
      .filter(Boolean)
      .join(", ")
  };
};
