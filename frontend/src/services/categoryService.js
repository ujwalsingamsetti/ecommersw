import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5002/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const categoryService = {
  getCategories: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return await api.get(`/categories?${queryString}`);
  },

  getCategory: async (id) => {
    return await api.get(`/categories/${id}`);
  }
};

export default categoryService;