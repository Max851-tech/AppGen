import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const productService = {
  getAll: () => apiClient.get('/products'),
  getById: (id) => apiClient.get(`/products/${id}`),
  create: (product) => apiClient.post('/products', product)
};

export const cartService = {
  getCart: (sessionId) => apiClient.get(`/cart/${sessionId}`),
  addToCart: (sessionId, productId, quantity) =>
    apiClient.post(`/cart/${sessionId}/add`, { productId, quantity }),
  removeFromCart: (sessionId, productId) =>
    apiClient.delete(`/cart/${sessionId}/remove/${productId}`),
  updateQuantity: (sessionId, productId, quantity) =>
    apiClient.put(`/cart/${sessionId}/update/${productId}`, { quantity }),
  clearCart: (sessionId) => apiClient.delete(`/cart/${sessionId}/clear`)
};

export const paymentService = {
  process: (sessionId, amount, items) =>
    apiClient.post('/payment/process', { sessionId, amount, items }),
  getStatus: (paymentId) => apiClient.get(`/payment/${paymentId}`)
};

export default apiClient;

// Ce fichier centralise les appels HTTP vers le backend.
// - `apiClient` est une instance axios avec baseURL configurée
// - `productService`, `cartService`, `paymentService` sont des helpers réutilisables
