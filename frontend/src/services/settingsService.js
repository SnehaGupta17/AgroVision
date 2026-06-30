import api, { clearApiCache } from "./api";
import { getAuthUser, saveAuthUser } from "./authService";

const withUserParams = () => {
  const user = getAuthUser();
  return user?.id ? { params: { user_id: user.id } } : {};
};

export const getSettings = async () => {
  const response = await api.get("/settings", withUserParams());
  return response.data;
};

export const updateSettings = async (settings) => {
  const response = await api.put("/settings", settings, withUserParams());
  clearApiCache();

  const authUser = getAuthUser();
  if (authUser && response.data?.account) {
    saveAuthUser({
      ...authUser,
      name: response.data.account.full_name,
      email: response.data.account.email,
      mobile_number: response.data.account.mobile_number
    });
  }

  return response.data;
};
