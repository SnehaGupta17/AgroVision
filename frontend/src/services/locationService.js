import axios from "axios";

export const reverseGeocodeLocation = async ({ latitude, longitude }) => {
  const response = await axios.get(
    "https://api.bigdatacloud.net/data/reverse-geocode-client",
    {
      params: {
        latitude,
        longitude,
        localityLanguage: "en"
      }
    }
  );

  return response.data;
};
