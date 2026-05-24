export const classNames = (...classes) => classes.filter(Boolean).join(" ");

export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const truncateText = (text, maxLength = 100) =>
  text?.length > maxLength ? text.substring(0, maxLength) + "..." : text;

export const celsiusToFahrenheit = (celsius) => (celsius * 9) / 5 + 32;

export const fahrenheitToCelsius = (fahrenheit) => ((fahrenheit - 32) * 5) / 9;

export const getWindDirection = (deg) => {
  const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return directions[Math.round(deg / 45) % 8];
};

export const getWeatherIcon = (condition) => {
  const icons = {
    clear: "☀️",
    cloudy: "☁️",
    rain: "🌧️",
    thunderstorm: "⛈️",
    snow: "❄️",
    mist: "🌫️",
  };
  return icons[condition?.toLowerCase()] || "🌡️";
};
