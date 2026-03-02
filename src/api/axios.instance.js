import axios from 'axios';

const backendUrl =  import.meta.env.VITE_BACKEND_URL; 

const api = axios.create({
  baseURL: backendUrl,
  withCredentials: true, // optional – keeps cookie fallback
});

// Request interceptor to add token from localStorage
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;