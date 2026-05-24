import axios from "axios";
import { NASA_API_KEY } from "../utils/constants";

const BASE_URL = "https://api.nasa.gov";

export const getSatelliteImagery = async (lat, lon, date) => {
  const { data } = await axios.get(`${BASE_URL}/planetary/earth/imagery`, {
    params: { lat, lon, date, api_key: NASA_API_KEY },
  });
  return data;
};

export const getMarsWeather = async () => {
  const { data } = await axios.get(
    `${BASE_URL}/insight_weather/?api_key=${NASA_API_KEY}&feedtype=json&ver=1.0`
  );
  return data;
};

export const getEarthAssets = async (lat, lon) => {
  const { data } = await axios.get(`${BASE_URL}/planetary/earth/assets`, {
    params: { lat, lon, api_key: NASA_API_KEY },
  });
  return data;
};
