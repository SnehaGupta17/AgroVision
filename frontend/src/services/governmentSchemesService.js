import api from "./api";
import {
  assessSchemeEligibility,
  DEFAULT_ELIGIBILITY_INPUT,
  GOVERNMENT_SCHEMES
} from "../data/governmentSchemes";
import { fetchFarmerProfile } from "./profileService";

const toFarmerInput = (profile) => ({
  ...DEFAULT_ELIGIBILITY_INPUT,
  state: profile?.state || DEFAULT_ELIGIBILITY_INPUT.state,
  district: profile?.district || DEFAULT_ELIGIBILITY_INPUT.district,
  farmSize: String(profile?.farm_size || DEFAULT_ELIGIBILITY_INPUT.farmSize),
  farmerCategory: Number(profile?.farm_size) <= 5 ? "Small & Marginal Farmers" : "All Landholder Farmers",
  crop: profile?.preferred_crops?.[0] || DEFAULT_ELIGIBILITY_INPUT.crop,
  soilType: profile?.soil_type || DEFAULT_ELIGIBILITY_INPUT.soilType,
  waterAvailability: profile?.water_availability || DEFAULT_ELIGIBILITY_INPUT.waterAvailability,
  preferredCrops: profile?.preferred_crops?.length ? profile.preferred_crops : DEFAULT_ELIGIBILITY_INPUT.preferredCrops
});

const withEligibility = (schemes, farmerInput) =>
  schemes.map((scheme) => ({
    ...scheme,
    eligibilityResult: assessSchemeEligibility(scheme, farmerInput)
  }));

export const fetchGovernmentSchemes = async (config = {}) => {
  try {
    const response = await api.get("/government-schemes", config);
    return response.data;
  } catch {
    return GOVERNMENT_SCHEMES;
  }
};

export const fetchRecommendedGovernmentSchemes = async (config = {}) => {
  try {
    const response = await api.get("/government-schemes/recommended", config);
    return response.data;
  } catch {
    let profile;
    try {
      profile = await fetchFarmerProfile();
    } catch {
      profile = null;
    }

    const farmerInput = toFarmerInput(profile);
    return withEligibility(GOVERNMENT_SCHEMES, farmerInput)
      .filter((scheme) => scheme.eligibilityResult.status !== "Not Eligible")
      .sort((left, right) => right.eligibilityResult.score - left.eligibilityResult.score)
      .slice(0, 4);
  }
};

export const fetchGovernmentSchemeById = async (id, config = {}) => {
  try {
    const response = await api.get(`/government-schemes/${id}`, config);
    return response.data;
  } catch {
    return GOVERNMENT_SCHEMES.find((scheme) => scheme.id === id) || null;
  }
};

export const checkGovernmentSchemeEligibility = async (farmerInput) => {
  try {
    const response = await api.post("/government-schemes/check-eligibility", farmerInput);
    return response.data;
  } catch {
    const assessed = withEligibility(GOVERNMENT_SCHEMES, farmerInput);
    return {
      eligible: assessed.filter((scheme) => scheme.eligibilityResult.status === "Eligible"),
      partiallyEligible: assessed.filter((scheme) => scheme.eligibilityResult.status === "Possibly Eligible"),
      notEligible: assessed.filter((scheme) => scheme.eligibilityResult.status === "Not Eligible")
    };
  }
};
