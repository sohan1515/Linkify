// API Configuration
const API_CONFIG = {
  // Base URL for API calls
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:5000',
  
  // API endpoints
  ENDPOINTS: {
    SHORTEN_URL: '/api/url/shorten',
    GET_ALL_URLS: '/api/url',
    DELETE_URL: '/api/url',
    REDIRECT_URL: '/'
  },
  
  // Request timeout (in milliseconds)
  TIMEOUT: 10000,
  
  // Headers for API requests
  HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
};

// Axios instance configuration
export const axiosConfig = {
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: API_CONFIG.HEADERS
};

export default API_CONFIG;
