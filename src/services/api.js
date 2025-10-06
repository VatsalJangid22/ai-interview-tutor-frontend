import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const API = axios.create({
  baseURL: API_BASE_URL, // your backend
  withCredentials: true,
}); 

// Response interceptor for unified error messages
API.interceptors.response.use(
  (response) => response,
  (error) => {
    // Normalize error shape
    const normalizedError = new Error(
      error?.response?.data?.message || error.message || "Request failed"
    );
    normalizedError.status = error?.response?.status;
    normalizedError.data = error?.response?.data;
    return Promise.reject(normalizedError);
  }
);

export default API;
