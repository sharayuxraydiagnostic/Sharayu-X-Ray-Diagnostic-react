import axios from 'axios';

// Change this to your deployed backend URL when you go live
// e.g. https://api.sharayuxraydiagnostic.com
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('sharayu_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Central place to turn backend error responses into readable messages
export function getErrorMessage(err) {
  if (err.response?.data?.message) return err.response.data.message;
  if (err.response?.data?.errors) {
    const firstError = Object.values(err.response.data.errors)[0];
    return firstError || 'Please check the form and try again.';
  }
  if (err.message === 'Network Error') return 'Could not reach the server. Please check your connection and try again.';
  return 'Something went wrong. Please try again in a moment.';
}

export default api;
