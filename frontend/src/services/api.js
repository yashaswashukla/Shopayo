import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (data) => api.post("/auth/login", data),
  register: (data) => api.post("/auth/register", data),
  getProfile: () => api.get("/auth/me"),
  updateProfile: (data) => api.put("/auth/profile", data),
  changePassword: (data) => api.put("/auth/change-password", data),
};

// Shops API
export const shopAPI = {
  create: (data) => api.post("/shops", data),
  getByUser: (userId) => api.get(`/shops/user/${userId}`),
  getById: (id) => api.get(`/shops/${id}`),
  update: (id, data) => api.put(`/shops/${id}`, data),
  delete: (id) => api.delete(`/shops/${id}`),
};

// Traders API
export const traderAPI = {
  create: (shopId, data) => api.post(`/traders/${shopId}`, data),
  getAll: (shopId, params) => api.get(`/traders/${shopId}`, { params }),
  getById: (traderId) => api.get(`/traders/detail/${traderId}`),
  getStatement: (traderId, params) =>
    api.get(`/traders/${traderId}/statement`, { params }),
  getOutstanding: (traderId) => api.get(`/traders/${traderId}/outstanding`),
  update: (traderId, data) => api.put(`/traders/${traderId}`, data),
  delete: (traderId) => api.delete(`/traders/${traderId}`),
};

// Products API
export const productAPI = {
  create: (shopId, data) => api.post(`/products/${shopId}`, data),
  getAll: (shopId, params) => api.get(`/products/${shopId}`, { params }),
  getById: (productId) => api.get(`/products/detail/${productId}`),
  update: (productId, data) => api.put(`/products/${productId}`, data),
  delete: (productId) => api.delete(`/products/${productId}`),
};

// Invoices API
export const invoiceAPI = {
  createPurchase: (data) => api.post("/invoices/purchase", data),
  createSale: (data) => api.post("/invoices/sale", data),
  getAll: (shopId, params) => api.get(`/invoices/${shopId}`, { params }),
  getById: (invoiceId) => api.get(`/invoices/detail/${invoiceId}`),
};

// Payments API
export const paymentAPI = {
  create: (data) => api.post("/payments", data),
  getAll: (shopId, params) => api.get(`/payments/${shopId}`, { params }),
  getByInvoice: (invoiceId) => api.get(`/payments/invoice/${invoiceId}`),
  getById: (paymentId) => api.get(`/payments/detail/${paymentId}`),
  delete: (paymentId) => api.delete(`/payments/${paymentId}`),
};

// Inventory API
export const inventoryAPI = {
  getProducts: (shopId) => api.get(`/inventory/${shopId}/products`),
  getLowStock: (shopId) => api.get(`/inventory/${shopId}/low-stock`),
  getProductStock: (productId) => api.get(`/inventory/product/${productId}`),
  getAvailableStock: (productId) =>
    api.get(`/inventory/product/${productId}/available`),
};

// Metrics API
export const metricsAPI = {
  getShopMetrics: (shopId) => api.get(`/metrics/${shopId}`),
  getSalesData: (shopId, params) =>
    api.get(`/metrics/${shopId}/sales`, { params }),
  getTopProducts: (shopId, limit) =>
    api.get(`/metrics/${shopId}/top-products`, { params: { limit } }),
  getTopCustomers: (shopId, limit) =>
    api.get(`/metrics/${shopId}/top-customers`, { params: { limit } }),
};

export default api;
