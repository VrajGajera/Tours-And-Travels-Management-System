import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  logout: () => api.post('/auth/logout'),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (userData) => api.put('/auth/profile', userData),
  changePassword: (passwordData) => api.put('/auth/change-password', passwordData),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (token, newPassword) => api.post('/auth/reset-password', { token, newPassword }),
  verifyToken: () => api.get('/auth/verify'),
};

// Flights API
export const flightsAPI = {
  getAll: (params) => api.get('/flights', { params }),
  getById: (id) => api.get(`/flights/${id}`),
  search: (query) => api.get('/flights/search/query', { params: { q: query } }),
  getPopularRoutes: () => api.get('/flights/popular/routes'),
  getAirlines: () => api.get('/flights/airlines/list'),
  getAirports: () => api.get('/flights/airports/list'),
  create: (flightData) => api.post('/flights', flightData),
  update: (id, flightData) => api.put(`/flights/${id}`, flightData),
  delete: (id) => api.delete(`/flights/${id}`),
  updateSeats: (id, seatData) => api.patch(`/flights/${id}/seats`, seatData),
};

// Hotels API
export const hotelsAPI = {
  getAll: (params) => api.get('/hotels', { params }),
  getById: (id) => api.get(`/hotels/${id}`),
  search: (query) => api.get('/hotels/search/query', { params: { q: query } }),
  getFeatured: () => api.get('/hotels/featured/list'),
  getPopularDestinations: () => api.get('/hotels/popular/destinations'),
  getCities: () => api.get('/hotels/cities/list'),
  getCountries: () => api.get('/hotels/countries/list'),
  getChains: () => api.get('/hotels/chains/list'),
  create: (hotelData) => api.post('/hotels', hotelData),
  update: (id, hotelData) => api.put(`/hotels/${id}`, hotelData),
  delete: (id) => api.delete(`/hotels/${id}`),
  addReview: (id, reviewData) => api.post(`/hotels/${id}/reviews`, reviewData),
  updateRooms: (id, roomData) => api.patch(`/hotels/${id}/rooms`, roomData),
};

// Packages API
export const packagesAPI = {
  getAll: (params) => api.get('/packages', { params }),
  getById: (id) => api.get(`/packages/${id}`),
  getFeatured: () => api.get('/packages/featured/list'),
  getTypes: () => api.get('/packages/types/list'),
  create: (packageData) => api.post('/packages', packageData),
  update: (id, packageData) => api.put(`/packages/${id}`, packageData),
  delete: (id) => api.delete(`/packages/${id}`),
};

// Destinations API
export const destinationsAPI = {
  getAll: (params) => api.get('/destinations', { params }),
  getById: (id) => api.get(`/destinations/${id}`),
  getFeatured: () => api.get('/destinations/featured/list'),
  getCountries: () => api.get('/destinations/countries/list'),
  create: (destinationData) => api.post('/destinations', destinationData),
  update: (id, destinationData) => api.put(`/destinations/${id}`, destinationData),
  delete: (id) => api.delete(`/destinations/${id}`),
};

// Places API
export const placesAPI = {
  getAll: (params) => api.get('/places', { params }),
  getById: (id) => api.get(`/places/${id}`),
  getFeatured: () => api.get('/places/featured/list'),
  getTypes: () => api.get('/places/types/list'),
  getCategories: () => api.get('/places/categories/list'),
  create: (placeData) => api.post('/places', placeData),
  update: (id, placeData) => api.put(`/places/${id}`, placeData),
  delete: (id) => api.delete(`/places/${id}`),
};

// Bookings API
export const bookingsAPI = {
  getUserBookings: (params) => api.get('/bookings/user', { params }),
  getById: (id) => api.get(`/bookings/${id}`),
  create: (bookingData) => api.post('/bookings', bookingData),
  update: (id, bookingData) => api.put(`/bookings/${id}`, bookingData),
  cancel: (id, reason) => api.patch(`/bookings/${id}/cancel`, { reason }),
  getStats: () => api.get('/bookings/stats/user'),
  getAllAdmin: (params) => api.get('/bookings/admin/all', { params }),
};

// Payments API
export const paymentsAPI = {
  getUserPayments: (params) => api.get('/payments/user', { params }),
  getById: (id) => api.get(`/payments/${id}`),
  create: (paymentData) => api.post('/payments', paymentData),
  process: (id) => api.post(`/payments/${id}/process`),
  refund: (id, refundData) => api.post(`/payments/${id}/refund`, refundData),
  getStats: () => api.get('/payments/stats/user'),
  getAllAdmin: (params) => api.get('/payments/admin/all', { params }),
};

// Utility functions
export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem('token', token);
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    localStorage.removeItem('token');
    delete api.defaults.headers.common['Authorization'];
  }
};

export const getAuthToken = () => {
  return localStorage.getItem('token');
};

export const isAuthenticated = () => {
  return !!getAuthToken();
};

export default api; 