import axios from 'axios';
import { API_BASE_URL } from '../config/constants';

// Create a pre-configured Axios client instance
const http = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Configure Axios response interceptor for clean payload resolution
http.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const errorMsg = error.response?.data?.error || error.message || 'API request failed';
    return Promise.reject(new Error(errorMsg));
  }
);

export default http;
