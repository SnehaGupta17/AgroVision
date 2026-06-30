import api from "./api";

export const fetchWeatherAnalysis = async (params, config = {}) => {
  const response = await api.get("/weather/analyze", { params, ...config });

  if (response.data?.error) {
    throw new Error(response.data.error);
  }

  return response.data;
};

