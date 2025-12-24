import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Tools API
export const toolsAPI = {
  getAll: () => api.get('/tools'),
  getById: (id) => api.get(`/tools/${id}`),
  create: (data) => api.post('/tools', data),
  update: (id, data) => api.put(`/tools/${id}`, data),
  delete: (id) => api.delete(`/tools/${id}`),
  recordUsage: (id, userId) => api.post(`/tools/${id}/usage`, { userId }),
};

// Agents API
export const agentsAPI = {
  getAll: () => api.get('/agents'),
  getById: (id) => api.get(`/agents/${id}`),
  create: (data) => api.post('/agents', data),
  update: (id, data) => api.put(`/agents/${id}`, data),
  delete: (id) => api.delete(`/agents/${id}`),
  recordUsage: (id, userId) => api.post(`/agents/${id}/usage`, { userId }),
};

// Data Layers API
export const dataLayersAPI = {
  getAll: () => api.get('/data-layers'),
  getById: (id) => api.get(`/data-layers/${id}`),
  create: (data) => api.post('/data-layers', data),
  update: (id, data) => api.put(`/data-layers/${id}`, data),
  delete: (id) => api.delete(`/data-layers/${id}`),
  recordUsage: (id, userId) => api.post(`/data-layers/${id}/usage`, { userId }),
};

// Upload API
export const uploadAPI = {
  uploadAgent: (formData) => api.post('/upload/agent', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  }),
};

// Stats API
export const statsAPI = {
  getStats: () => api.get('/stats'),
};

export default api;

