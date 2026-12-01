import api from "./axios";

// Register for an event
export const registerEvent = async (eventId, data = {}) => {
  const response = await api.post(
    `/registrations/${eventId}`,
    data
  );

  return response.data;
};

// Get logged-in user's event registrations
export const getMyRegistrations = async () => {
  const response = await api.get("/registrations/my");

  return response.data;
};