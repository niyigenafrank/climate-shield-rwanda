import { useState, useEffect, useCallback } from "react";
import { getCurrentWeather, getForecast } from "../services/weatherApi";
import { getCache, setCache } from "../utils/offlineStorage";

const MOCK_WEATHER = {
  main: { temp: 23, humidity: 58 },
  weather: [{ description: "Partly cloudy" }],
  wind: { speed: 3.2 },
};

const MOCK_FORECAST = { list: [] };

export const useWeather = (lat, lon) => {
  const [weather, setWeather] = useState(() => getCache("weather_current") || MOCK_WEATHER);
  const [forecast, setForecast] = useState(() => getCache("weather_forecast") || MOCK_FORECAST);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [offline, setOffline] = useState(false);

  const fetchData = useCallback(async () => {
    if (!lat || !lon) return;
    setLoading(true);
    setError(null);
    setOffline(false);
    try {
      const [current, forecastData] = await Promise.all([
        getCurrentWeather(lat, lon),
        getForecast(lat, lon),
      ]);
      setWeather(current);
      setForecast(forecastData);
      setCache("weather_current", current, 30);
      setCache("weather_forecast", forecastData, 30);
    } catch {
      const cached = getCache("weather_current");
      const cachedForecast = getCache("weather_forecast");
      if (cached || cachedForecast) {
        setOffline(true);
      } else {
        setWeather(MOCK_WEATHER);
        setForecast(MOCK_FORECAST);
        setOffline(true);
      }
    } finally {
      setLoading(false);
    }
  }, [lat, lon]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchData();
  }, [fetchData]);

  return { weather, forecast, loading, error, offline, refetch: fetchData };
};
