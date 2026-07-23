import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api",
    headers: {
        "Content-Type": "application/json",
    },
});

api.interceptors.request.use((config) => {
    const token = window.localStorage.getItem("intelsense-token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const predictSentiment = (text) => api.post("/ai/predict", { text }).then((response) => response.data);
export const loginUser = (credentials) => api.post("/auth/login", credentials).then((response) => response.data);
export const registerUser = (credentials) => api.post("/auth/register", credentials).then((response) => response.data);
export const fetchAnalytics = () => api.get("/analytics").then((response) => response.data);
export const fetchHistory = () => api.get("/feedback/me").then((response) => response.data);
export const submitFeedback = (payload) => api.post("/feedback", payload).then((response) => response.data);

export default api;