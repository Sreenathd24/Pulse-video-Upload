import axios from "axios";
import { AUTH_STORAGE_KEYS } from "../utils/authStorage";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,

});


api.interceptors.request.use((config) => {
  const token = localStorage.getItem(AUTH_STORAGE_KEYS.token);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  
  if (!(config.data instanceof FormData)) {
    config.headers['Content-Type'] = 'application/json';
  }
  
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(AUTH_STORAGE_KEYS.token);
      localStorage.removeItem(AUTH_STORAGE_KEYS.user);
      window.location.href = "/login";
      return Promise.reject(error);
    }
    return Promise.reject(error);
  }
);

export default api;

export function getApiErrorMessage(error) {
  if (!error) return "Something went wrong.";
  const msg = error.response?.data?.message ?? error.response?.data?.error;
  if (typeof msg === "string") return msg;
  if (error.response?.status === 403) return "You don't have permission to do this.";
  if (error.response?.status === 404) return "Resource not found.";
  if (error.response?.status >= 500) return "Server error. Please try again later.";
  return error.message || "Something went wrong.";
}