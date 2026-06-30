import api, { clearApiCache } from "./api";

export const fetchFarmerProfile = async (config = {}) => {
  const response = await api.get("/profile", config);
  return response.data;
};

export const fetchFarmerProfileStats = async (config = {}) => {
  const response = await api.get("/profile/stats", config);
  return response.data;
};

export const updateFarmerProfile = async (profile) => {
  const response = await api.put("/profile", profile);
  clearApiCache();
  return response.data;
};

export const refreshFarmerProfile = async () => {
  clearApiCache();
  const [profile, stats] = await Promise.all([
    fetchFarmerProfile({ bypassCache: true }),
    fetchFarmerProfileStats({ bypassCache: true })
  ]);

  return { profile, stats };
};
