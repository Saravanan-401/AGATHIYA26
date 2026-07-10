import axios from 'axios';

const http = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

http.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const errorMsg = error.response?.data?.error || error.message || 'API request failed';
    return Promise.reject(new Error(errorMsg));
  }
);

export default http;
