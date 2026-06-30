import api from "./api";

export const generateCropRecommendation = async (payload) => {
  const response = await api.post("/recommendation/generate", payload);
  return response.data;
};
