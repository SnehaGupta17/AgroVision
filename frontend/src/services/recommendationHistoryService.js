import api from "./api";

export const fetchRecommendationHistory = async (config = {}) => {
  const response = await api.get("/history", config);
  return response.data;
};

export const fetchLatestRecommendationHistory = async (config = {}) => {
  const response = await api.get("/history/latest", config);
  return response.data;
};

export const fetchRecommendationHistoryById = async (id, config = {}) => {
  const response = await api.get(`/history/${id}`, config);
  return response.data;
};

