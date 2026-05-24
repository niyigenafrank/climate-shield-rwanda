import { generateMockWeather } from "../mock/satelliteData.js";

export const getCurrentWeather = async (req, res, next) => {
  try {
    const { lat, lon, province } = req.query;
    const data = generateMockWeather(province || "Kigali City");
    res.json({ ...data, source: lat && lon ? "api" : "mock" });
  } catch (err) {
    next(err);
  }
};

export const getForecast = async (req, res, next) => {
  try {
    const { lat, lon, province } = req.query;
    const days = 7;
    const forecast = Array.from({ length: days }, (_, i) => {
      const base = generateMockWeather(province || "Kigali City");
      return {
        date: new Date(Date.now() + i * 86400000).toISOString().split("T")[0],
        ...base,
      };
    });
    res.json({ forecast, count: days });
  } catch (err) {
    next(err);
  }
};

export const getHistoricalWeather = async (req, res, next) => {
  try {
    const { lat, lon, days = 30 } = req.query;
    const history = Array.from({ length: parseInt(days) }, (_, i) => {
      const base = generateMockWeather("Kigali City");
      return {
        date: new Date(Date.now() - i * 86400000).toISOString().split("T")[0],
        ...base,
      };
    });
    res.json({ history, count: parseInt(days) });
  } catch (err) {
    next(err);
  }
};
