import api from "./api";
import { clearApiCache } from "./api";

const AUTH_USER_KEY = "agrovision_auth_user";

export const saveAuthUser = (user) => {
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
};

export const getAuthUser = () => {
  const storedUser = localStorage.getItem(AUTH_USER_KEY);
  if (!storedUser) return null;

  try {
    return JSON.parse(storedUser);
  } catch {
    localStorage.removeItem(AUTH_USER_KEY);
    return null;
  }
};

export const clearAuthUser = () => {
  localStorage.removeItem(AUTH_USER_KEY);
};

export const registerUser = async (payload) => {
  const response = await api.post("/users/register", payload);
  clearApiCache();
  saveAuthUser(response.data);
  return response.data;
};

export const loginUser = async (payload) => {
  const response = await api.post("/users/login", payload);
  clearApiCache();
  saveAuthUser(response.data);
  return response.data;
};
