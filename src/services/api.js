// src/services/api.js
import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 12000,
  headers: { 'Content-Type': 'application/json' },
});

// ─── REQUEST INTERCEPTOR ──────────────────────────────────────
client.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('arche_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// ─── RESPONSE INTERCEPTOR ─────────────────────────────────────
client.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status  = error.response?.status;
    const message = error.response?.data?.message || error.message;

    if (status === 401) {
      localStorage.removeItem('arche_token');
      // Only redirect if not already on auth page
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }

    const customError = new Error(message);
    customError.status = status;
    return Promise.reject(customError);
  }
);

export default client;

// ─── PRODUCTS ─────────────────────────────────────────────────
export const productsAPI = {
  getAll: (params = {}) => client.get('/products', { params }),
  getById: (id) => client.get(`/products/${id}`),
  getBySlug: (slug) => client.get(`/products/slug/${slug}`),
  search: (query) => client.get('/products/search', { params: { q: query } }),
  getFeatured: () => client.get('/products/featured'),
  getRelated: (id) => client.get(`/products/${id}/related`),
  getReviews: (id) => client.get(`/products/${id}/reviews`),
  addReview: (id, data) => client.post(`/products/${id}/reviews`, data),
};

// ─── AUTH ─────────────────────────────────────────────────────
export const authAPI = {
  login: (email, password) => client.post('/auth/login', { email, password }),
  register: (data) => client.post('/auth/register', data),
  logout: () => client.post('/auth/logout'),
  me: () => client.get('/auth/me'),
  forgotPassword: (email) => client.post('/auth/forgot-password', { email }),
  resetPassword: (token, password) => client.post('/auth/reset-password', { token, password }),
};

// ─── ORDERS ───────────────────────────────────────────────────
export const ordersAPI = {
  create: (data) => client.post('/orders', data),
  getById: (id) => client.get(`/orders/${id}`),
  getMyOrders: () => client.get('/orders/me'),
  trackOrder: (id) => client.get(`/orders/${id}/track`),
};

// ─── PAYMENT ──────────────────────────────────────────────────
export const paymentAPI = {
  createIntent: (amount, currency = 'usd') =>
    client.post('/payment/create-intent', { amount, currency }),
  validateCoupon: (code) =>
    client.post('/payment/validate-coupon', { code }),
};

// ─── NEWSLETTER ───────────────────────────────────────────────
export const newsletterAPI = {
  subscribe: (email) => client.post('/newsletter/subscribe', { email }),
};
