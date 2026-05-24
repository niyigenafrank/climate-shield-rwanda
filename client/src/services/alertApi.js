import axios from "axios";
import { API_BASE_URL } from "../utils/constants";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const getAlerts = async (params) => {
  const { data } = await api.get("/alerts", { params });
  return data;
};

export const getAlertById = async (id) => {
  const { data } = await api.get(`/alerts/${id}`);
  return data;
};

export const createAlert = async (alertData, token) => {
  const { data } = await api.post("/alerts", alertData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return data;
};

export const dismissAlert = async (id, token) => {
  const { data } = await api.patch(
    `/alerts/${id}/dismiss`,
    {},
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return data;
};
