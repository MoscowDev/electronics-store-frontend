import axios from 'axios';

const BASE = import.meta.env.VITE_API_URL || '';

const api = axios.create({
  baseURL: `${BASE}/api`,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

// ── Attach JWT ────────────────────────────────────────────────────────────────
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ── Handle 401 globally ───────────────────────────────────────────────────────
api.interceptors.response.use(
  (res) => res.data,          // unwrap ApiResponse wrapper
  async (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.dispatchEvent(new Event('auth:logout'));
    }
    const msg = err.response?.data?.message || err.message || 'Something went wrong';
    return Promise.reject(new Error(msg));
  },
);

export default api;

// ── Auth ──────────────────────────────────────────────────────────────────────
export const authApi = {
  register:       (data) => api.post('/auth/register', data),
  login:          (data) => api.post('/auth/login', data),
  refresh:        (refreshToken) => api.post('/auth/refresh', { refreshToken }),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword:  (token, newPassword) => api.post('/auth/reset-password', { token, newPassword }),
  verifyEmail:    (token) => api.get(`/auth/verify-email?token=${token}`),
};

// ── Products ──────────────────────────────────────────────────────────────────
export const productsApi = {
  list:     (params) => api.get('/products', { params }),
  getById:  (id)     => api.get(`/products/${id}`),
  getBySlug:(slug)   => api.get(`/products/slug/${slug}`),
  featured: (params) => api.get('/products/featured', { params }),
  categories: ()     => api.get('/categories'),
  brands:     ()     => api.get('/brands'),
};

// ── Cart ──────────────────────────────────────────────────────────────────────
export const cartApi = {
  get:        ()            => api.get('/cart'),
  addItem:    (productId, quantity) => api.post('/cart/items', { productId, quantity }),
  updateItem: (itemId, quantity)    => api.put(`/cart/items/${itemId}`, { quantity }),
  removeItem: (itemId)              => api.delete(`/cart/items/${itemId}`),
  clear:      ()                    => api.delete('/cart'),
};

// ── Orders ────────────────────────────────────────────────────────────────────
export const ordersApi = {
  place:    (data)   => api.post('/orders', data),
  myOrders: (params) => api.get('/orders/me', { params }),
  getById:  (id)     => api.get(`/orders/me/${id}`),
  cancel:   (id)     => api.delete(`/orders/me/${id}`),
};

// ── Payments ──────────────────────────────────────────────────────────────────
export const paymentsApi = {
  initialize: (data)      => api.post('/payments/initialize', data),
  verify:     (reference) => api.get(`/payments/verify?reference=${reference}`),
  myHistory:  (params)    => api.get('/payments/me', { params }),
};
