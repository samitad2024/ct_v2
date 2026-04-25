import axios from 'axios';
import Cookies from 'js-cookie';

const API_BASE_URL = '/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach JWT token
apiClient.interceptors.request.use(
  (config) => {
    const token = Cookies.get('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Handle auth errors
apiClient.interceptors.response.use(
  (response) => {
    console.log(`API SUCCESS: ${response.config.url}`, response.data);
    return response;
  },
  (error) => {
    console.error(`API ERROR: ${error.config?.url}`, error.response?.data || error.message);
    if (error.response?.status === 401 || error.response?.status === 403) {
      // Handle session expiry
      Cookies.remove('accessToken');
      Cookies.remove('user');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);
