import api from "./api";

export const fetchMarketAnalysis = async (config = {}) => {
  const response = await api.get("/market/analyze", {
    timeout: 15000,
    ...config
  });
  
  if (response.data?.error) {
    throw new Error(response.data.error);
  }

  return response.data;
};

