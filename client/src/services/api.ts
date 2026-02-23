import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:4000/api', // Varsayılan yerel sunucu portu
});

// Request interceptor: Token eklemek için
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Response interceptor: 401 hatasında logine yönlendirmek için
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

export default api;
