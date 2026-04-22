import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// API Services
export const productService = {
  getAll: (page = 1, limit = 10, filters = {}) =>
    apiClient.get('/products', { params: { page, limit, ...filters } }),
  getById: (id) => apiClient.get(`/products/${id}`),
  getBySku: (sku) => apiClient.get(`/products/sku/${sku}`),
  create: (data) => apiClient.post('/products', data),
  update: (id, data) => apiClient.put(`/products/${id}`, data),
  delete: (id) => apiClient.delete(`/products/${id}`),
  getLowStock: () => apiClient.get('/products/low-stock'),
};

export const customerService = {
  getAll: (page = 1, limit = 10) =>
    apiClient.get('/customers', { params: { page, limit } }),
  getById: (id) => apiClient.get(`/customers/${id}`),
  getByCode: (code) => apiClient.get(`/customers/code/${code}`),
  create: (data) => apiClient.post('/customers', data),
  update: (id, data) => apiClient.put(`/customers/${id}`, data),
  getTransactionHistory: (id) => apiClient.get(`/customers/${id}/transactions`),
};

export const transactionService = {
  create: (data) => apiClient.post('/transactions', data),
  getById: (id) => apiClient.get(`/transactions/${id}`),
  getByDateRange: (startDate, endDate, paymentMethod = null) =>
    apiClient.get('/transactions', { params: { startDate, endDate, paymentMethod } }),
  getDailySummary: (date) => apiClient.get(`/reports/daily-summary`, { params: { date } }),
};

export const tableService = {
  getAll: () => apiClient.get('/tables'),
  updateStatus: (id, status) => apiClient.put(`/tables/${id}/status`, { status }),
};

export const discountService = {
  getAll: () => apiClient.get('/discounts'),
  getByDate: (date) => apiClient.get(`/discounts`, { params: { date } }),
};

export const authService = {
  login: (credentials) => apiClient.post('/auth/login', credentials),
  logout: () => localStorage.removeItem('token'),
  getCurrentUser: () => apiClient.get('/auth/me'),
};

export default apiClient;
