import axios from 'axios';
import toast from 'react-hot-toast';

const API = axios.create({ baseURL: '/api' });

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token') || localStorage.getItem('adminToken');
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

API.interceptors.response.use(
  (res) => res,
  (err) => {
    const msg = err.response?.data?.message || 'Something went wrong';
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('adminToken');
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }
    toast.error(msg);
    return Promise.reject(err);
  }
);

export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  loginAdmin: (data) => API.post('/auth/login/admin', data),
  verifyEmail: (token) => API.get(`/auth/verify-email/${token}`),
  forgotPassword: (data) => API.post('/auth/forgot-password', data),
  resetPassword: (token, data) => API.post(`/auth/reset-password/${token}`, data),
  getMe: () => API.get('/auth/me'),
  updateProfile: (data) => API.put('/auth/profile', data),
};

export const pizzaAPI = {
  getAll: (params) => API.get('/pizzas', { params }),
  get: (id) => API.get(`/pizzas/${id}`),
  create: (data) => API.post('/pizzas', data),
  update: (id, data) => API.put(`/pizzas/${id}`, data),
  delete: (id) => API.delete(`/pizzas/${id}`),
};

export const cartAPI = {
  get: () => API.get('/cart'),
  add: (data) => API.post('/cart', data),
  update: (itemId, data) => API.put(`/cart/${itemId}`, data),
  remove: (itemId) => API.delete(`/cart/${itemId}`),
  clear: () => API.delete('/cart'),
};

export const paymentAPI = {
  createOrder: (data) => API.post('/payment/create-order', data),
  verify: (data) => API.post('/payment/verify', data),
};

export const orderAPI = {
  create: (data) => API.post('/orders', data),
  getMine: () => API.get('/orders'),
  get: (id) => API.get(`/orders/${id}`),
  getAll: (params) => API.get('/orders/all', { params }),
  updateStatus: (id, status) => API.put(`/orders/${id}/status`, { status }),
};

export const adminAPI = {
  getUsers: () => API.get('/admin/users'),
  getUser: (id) => API.get(`/admin/users/${id}`),
  getAnalytics: () => API.get('/admin/analytics'),
  getInventory: (params) => API.get('/admin/inventory', { params }),
  addInventory: (data) => API.post('/admin/inventory', data),
  updateInventory: (id, data) => API.put(`/admin/inventory/${id}`, data),
  deleteInventory: (id) => API.delete(`/admin/inventory/${id}`),
};

export default API;
