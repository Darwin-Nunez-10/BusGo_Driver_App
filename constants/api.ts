export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL || "http://192.168.100.191:9000";

export const API_ENDPOINTS = {
  LOGIN: "/api/login",
  REGISTER: "/api/v1/user-service/users/register",
  GOOGLE_LOGIN: "/api/v1/login",
  NEARBY_STOPS: "/api/v1/stops/near-stops",
};

export const getApiUrl = (endpoint: string): string => {
  return `${API_BASE_URL}${endpoint}`;
};
