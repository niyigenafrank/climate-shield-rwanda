import axios from "axios";
import { API_BASE_URL } from "../utils/constants";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const login = async (email, password) => {
  const { data } = await api.post("/auth/login", { email, password });
  return data;
};

export const register = async (userData) => {
  const { data } = await api.post("/auth/register", userData);
  return data;
};

export const getProfile = async (token) => {
  const { data } = await api.get("/auth/profile", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return data;
};

export const updateProfile = async (userData, token) => {
  const { data } = await api.put("/auth/profile", userData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return data;
};
