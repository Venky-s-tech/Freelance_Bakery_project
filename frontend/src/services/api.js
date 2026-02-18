import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const getCategories = () => api.get('/categories');
export const getProducts = () => api.get('/products');
export const getProductsByCategory = (id) => api.get(`/products/category/${id}`);
export const getProductById = (id) => api.get(`/products/${id}`);
export const createOrder = (order) => api.post('/orders', order);
export const registerUser = (user) => api.post('/customers/register', user);
export const loginUser = (credentials) => api.post('/customers/login', credentials);

// Admin
export const createProduct = (product) => api.post('/products', product);
export const updateProduct = (id, product) => api.put(`/products/${id}`, product);
export const deleteProduct = (id) => api.delete(`/products/${id}`);

export default api;
