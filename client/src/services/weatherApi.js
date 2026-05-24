import axios from "axios";
import { API_BASE_URL, WEATHER_API_KEY } from "../utils/constants";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const getCurrentWeather = async (lat, lon) => {
  const { data } = await api.get("/weather/current", {
    params: { lat, lon, appid: WEATHER_API_KEY },
  });
  return data;
};

export const getForecast = async (lat, lon) => {
  const { data } = await api.get("/weather/forecast", {
    params: { lat, lon, appid: WEATHER_API_KEY },
  });
  return data;
};

export const getHistoricalWeather = async (lat, lon, date) => {
  const { data } = await api.get("/weather/historical", {
    params: { lat, lon, date, appid: WEATHER_API_KEY },
  });
  return data;
};
