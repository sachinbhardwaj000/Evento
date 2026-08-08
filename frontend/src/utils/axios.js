import axios from 'axios';

const defaultProxy = typeof window !== 'undefined' ? '/api/proxy' : 'http://localhost:5000/api';
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL ?? defaultProxy,
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;
