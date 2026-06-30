import api from "./api";
import { getAuthUser } from "./authService";

const withUserParams = () => {
  const user = getAuthUser();
  return user?.id ? { params: { user_id: user.id } } : {};
};

export const getSupportTickets = async () => {
  const response = await api.get("/support/tickets", withUserParams());
  return response.data;
};

export const createSupportTicket = async (ticket) => {
  const formData = new FormData();

  Object.entries(ticket).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      formData.append(key, value);
    }
  });

  const response = await api.post("/support/ticket", formData, {
    ...withUserParams(),
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });

  return response.data;
};

export const submitSupportFeedback = async (feedback) => {
  const response = await api.post("/support/feedback", feedback, withUserParams());
  return response.data;
};
