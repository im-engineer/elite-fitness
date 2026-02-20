// src/api/axios.ts
import axios from 'axios';

// Base URL (you can move to .env later: import.meta.env.VITE_API_BASE_URL)
const BASE_URL = 'http://localhost:5000/api';

console.log('[Axios] Base URL configured:', BASE_URL);

export const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Automatically attach token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  // Log every request URL + method + payload (for debugging)
  console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`);
  if (config.data) {
    console.log('[API Payload]:', JSON.stringify(config.data, null, 2));
  }

  return config;
});

// Handle 401 (unauthorized) globally → logout
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn('[API] 401 Unauthorized → Logging out');
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);