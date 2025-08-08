import axios from "axios";

const API_BASE_URL = "http://localhost:8080";

const api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true,
});

export const register = (data) => api.post("/auth/register", data);

export const login = async (data) => {
    try {
        await api.post("/auth/login", data);
        return "Login successful";
    } catch (error) {
        console.error("Login Error:", error.response?.data || error.message);
        throw error;
    }
};

export const logout = async () => {
    await api.post("/auth/logout");
};

export const fetchUser = async () => {
    try {
        const res = await api.get("/user/me");
        return res.data;
    } catch (error) {
        console.error("fetchUser Hata:", error.response?.data || error.message);
        throw error;
    }
};

export const getAllProducts = async () => {
    const response = await api.get("/products");
    return response.data;
};

export const getCart = async () => {
    try {
        const res = await api.get("/cart/me");
        return res.data;
    } catch (error) {
        console.error("getCart Hata:", error.response?.data || error.message);
        throw error;
    }
};

export const addToCart = async (productId, quantity) => {
    try {
        const res = await api.post(`/cart/add`, null, {
            params: { productId, quantity },
        });
        return res.data;
    } catch (error) {
        console.error("addToCart Hata:", error.response?.data || error.message);
        throw error;
    }
};

export const removeFromCart = async (productId) => {
    try {
        await api.delete(`/cart/remove/${productId}`);
    } catch (error) {
        console.error("removeFromCart Hata:", error.response?.data || error.message);
        throw error;
    }
};

export const createOrder = async () => {
    try {
        const res = await api.post("/orders/create");
        return res.data;
    } catch (error) {
        console.error("createOrder Hata:", error.response?.data || error.message);
        throw error;
    }
};

export const mergeLocalCartToApi = async (items) => {
    try {
        const res = await api.post("/cart/merge", items);
        return res.data;
    } catch (error) {
        console.error("mergeLocalCartToApi Hata:", error.response?.data || error.message);
        throw error;
    }
};

export const getOrders = async () => {
    try {
        const res = await api.get("/orders/my-orders");
        return res.data;
    } catch (error) {
        console.error("getOrders Hata:", error.response?.data || error.message);
        throw error;
    }
};
