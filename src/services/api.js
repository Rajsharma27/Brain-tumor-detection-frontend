import axios from 'axios';

// Configure axios defaults
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 120000, // 2 minutes for file upload and processing
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('API Response Error:', error);
    
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;
      console.error(`Server Error ${status}:`, data);
      
      switch (status) {
        case 400:
          throw new Error(data.detail || 'Invalid request data');
        case 404:
          throw new Error('Resource not found');
        case 413:
          throw new Error('File too large. Maximum size is 10MB.');
        case 415:
          throw new Error('Unsupported file type. Please upload PNG, JPG, or TIFF files.');
        case 500:
          throw new Error('Server error. Please try again later.');
        default:
          throw new Error(data.detail || `Server error: ${status}`);
      }
    } else if (error.request) {
      // Network error
      console.error('Network Error:', error.request);
      throw new Error('Network error. Please check your connection and try again.');
    } else {
      // Other error
      console.error('Unknown Error:', error.message);
      throw new Error(error.message || 'An unexpected error occurred');
    }
  }
);

export const apiService = {
  // Health check
  healthCheck: async () => {
    try {
      const response = await api.get('/health');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Brain scan analysis
  analyzeBrainScan: async (imageFile, patientData) => {
    try {
      const formData = new FormData();
      formData.append('file', imageFile);
      formData.append('name', patientData.name);
      formData.append('age', patientData.age.toString());
      formData.append('gender', patientData.gender);
      formData.append('symptoms', patientData.symptoms || 'Not specified');

      console.log('Uploading file:', imageFile.name, 'Size:', imageFile.size, 'bytes');
      console.log('Patient data:', patientData);

      const response = await api.post('/prediction', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        timeout: 180000, // 3 minutes for prediction
      });

      return response.data;
    } catch (error) {
      console.error('Brain scan analysis error:', error);
      throw error;
    }
  },

  // Download report
  downloadReport: async (filename) => {
    try {
      console.log('Downloading report:', filename);
      
      const response = await api.get(`/report/${filename}`, {
        responseType: 'blob',
        timeout: 30000, // 30 seconds for download
      });

      // Create blob URL and trigger download
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      return true;
    } catch (error) {
      console.error('Report download error:', error);
      throw error;
    }
  },

  // Chat with AI assistant
  chat: async (message, sessionId) => {
    try {
      const formData = new FormData();
      formData.append('message', message);
      formData.append('session_id', sessionId);

      console.log('Sending chat message:', message);

      const response = await api.post('/chat', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        timeout: 60000, // 1 minute for chat response
      });

      return response.data;
    } catch (error) {
      console.error('Chat error:', error);
      throw error;
    }
  },

  // Get server info
  getServerInfo: async () => {
    try {
      const response = await api.get('/');
      return response.data;
    } catch (error) {
      console.error('Server info error:', error);
      throw error;
    }
  }
};

// Utility function to check if API is available
export const checkApiAvailability = async () => {
  try {
    await apiService.healthCheck();
    return true;
  } catch (error) {
    console.error('API not available:', error);
    return false;
  }
};

// File validation utilities
export const validateImageFile = (file) => {
  const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/tiff'];
  const maxSize = 10 * 1024 * 1024; // 10MB

  if (!file) {
    throw new Error('Please select a file');
  }

  if (!allowedTypes.includes(file.type)) {
    throw new Error('Invalid file type. Please upload PNG, JPG, JPEG, or TIFF files.');
  }

  if (file.size > maxSize) {
    throw new Error('File too large. Maximum size is 10MB.');
  }

  return true;
};

export const validatePatientData = (data) => {
  const errors = [];

  if (!data.name || data.name.trim().length < 2) {
    errors.push('Patient name must be at least 2 characters long');
  }

  if (!data.age || data.age < 1 || data.age > 120) {
    errors.push('Please enter a valid age between 1 and 120');
  }

  if (!data.gender) {
    errors.push('Please select a gender');
  }

  if (errors.length > 0) {
    throw new Error(errors.join(', '));
  }

  return true;
};

export default apiService;