import axios from 'axios';

const BASE_URL = process.env.API_URL || 'http://localhost:8080/api/v1';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to attach token
apiClient.interceptors.request.use((config) => {
  // Logic to get token from storage depending on platform (AsyncStorage / electron-store)
  // config.headers.Authorization = `Bearer ${token}`;
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    // Handle 401 and token refresh logic here
    return Promise.reject(error);
  }
);
