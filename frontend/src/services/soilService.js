import api from "./api";

export const extractSoilCard = async ({ imageBase64, mimeType }) => {
  const response = await api.post("/soil/extract-card", {
    image_base64: imageBase64,
    mime_type: mimeType
  });

  return response.data;
};

export const analyzeSoil = async (payload) => {
  const response = await api.post("/soil/analyze", payload);
  return response.data;
};

export const analyzeSoilCard = async ({ imageBase64, mimeType, temperature, humidity, rainfall }) => {
  const response = await api.post("/soil/analyze-card", {
    image_base64: imageBase64,
    mime_type: mimeType,
    temperature,
    humidity,
    rainfall
  });

  return response.data;
};
