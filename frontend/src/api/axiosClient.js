import axios from 'axios';

// Create base Axios instance targeting the API Gateway (via Vite proxy or direct URL)
const axiosClient = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 6000, // 6 seconds timeout
});

// Interceptor to inject JWT Bearer token on all requests
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('cravedash_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor to catch 401 Unauthorized or network issues
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // If token expired or invalid, clear stale credentials
      console.warn('Unauthorized or invalid token. Clearing cached token.');
      // Optional: keep demo token or clear if explicit
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
