import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
});

// This interceptor automatically attaches the token to every request
API.interceptors.request.use((req) => {
    const token = localStorage.getItem("token");
    if (token) {
        // Bearer token standard format
        req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
});

export default API;