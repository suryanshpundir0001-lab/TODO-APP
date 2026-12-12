import axios from 'axios';

export const TOKEN_STORAGE_KEY = 'taskflow_token';

/**
 * Central Axios instance configured for our Express REST API.
 * - Uses VITE_API_URL (defaults to '/api' so Vite proxies to http://localhost:5000).
 * - Automatically attaches the stored JWT token on every outgoing request.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Let callers handle normal errors, while dispatching a global event for expired sessions
    if (error.response?.status === 401 && localStorage.getItem(TOKEN_STORAGE_KEY)) {
      window.dispatchEvent(new CustomEvent('auth:unauthorized'));
    }

    const message =
      error.response?.data?.message ||
      error.response?.data?.errors?.[0]?.message ||
      error.message ||
      'Something went wrong. Please try again.';

    return Promise.reject(new Error(message));
  }
);

export default api;
