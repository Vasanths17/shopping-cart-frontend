import axios from 'axios';

// 1. Create a centralized Axios instance
const api = axios.create({
    baseURL: 'http://localhost:8080/api',
});

// 2. Add an interceptor to automatically attach the JWT token
api.interceptors.request.use(
    (config) => {
        // Look for the token in the browser's local storage
        const token = localStorage.getItem('token');
        
        // If a token exists, attach it to the Authorization header
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;