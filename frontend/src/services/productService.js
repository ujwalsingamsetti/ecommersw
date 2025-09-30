import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5002/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const productService = {
  getProducts: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return await api.get(`/products?${queryString}`);
  },

  getProduct: async (id) => {
    return await api.get(`/products/${id}`);
  },

  searchProducts: async (query) => {
    return await api.get(`/products?search=${query}`);
  }
};

export default productService;