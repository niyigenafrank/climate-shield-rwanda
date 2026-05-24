import { createContext, useContext, useState, useCallback } from "react";
import { getCurrentWeather, getForecast } from "../services/weatherApi";

const WeatherContext = createContext(null);

// eslint-disable-next-line react-refresh/only-export-components
export const useWeatherContext = () => {
  const ctx = useContext(WeatherContext);
  if (!ctx) throw new Error("useWeatherContext must be used within WeatherProvider");
  return ctx;
};

export const WeatherProvider = ({ children }) => {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = useCallback(async (lat, lon) => {
    setLoading(true);
    setError(null);
    try {
      const [weatherData, forecastData] = await Promise.all([
        getCurrentWeather(lat, lon),
        getForecast(lat, lon),
      ]);
      setCurrentWeather(weatherData);
      setForecast(forecastData);
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Failed to fetch weather data");
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <WeatherContext.Provider
      value={{ currentWeather, forecast, loading, error, fetchWeather }}
    >
      {children}
    </WeatherContext.Provider>
  );
};
