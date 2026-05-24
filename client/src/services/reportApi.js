import axios from "axios";
import { API_BASE_URL } from "../utils/constants";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const getReports = async (params, token) => {
  const { data } = await api.get("/reports", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
  return data;
};

export const getReportById = async (id, token) => {
  const { data } = await api.get(`/reports/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return data;
};

export const generateReport = async (config, token) => {
  const { data } = await api.post("/reports/generate", config, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return data;
};

export const downloadReport = async (id, token) => {
  const { data } = await api.get(`/reports/${id}/download`, {
    headers: { Authorization: `Bearer ${token}` },
    responseType: "blob",
  });
  return data;
};
