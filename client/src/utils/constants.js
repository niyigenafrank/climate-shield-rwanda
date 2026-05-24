export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export const WEATHER_API_KEY = import.meta.env.VITE_WEATHER_API_KEY || "";
export const NASA_API_KEY = import.meta.env.VITE_NASA_API_KEY || "DEMO_KEY";

export const ALERT_TYPES = {
  STORM: "storm",
  FLOOD: "flood",
  DROUGHT: "drought",
  HEATWAVE: "heatwave",
  FROST: "frost",
};

export const WEATHER_CONDITIONS = {
  CLEAR: "clear",
  CLOUDY: "cloudy",
  RAIN: "rain",
  THUNDERSTORM: "thunderstorm",
  SNOW: "snow",
  MIST: "mist",
};

export const ROUTES = {
  HOME: "/",
  DASHBOARD: "/dashboard",
  WEATHER: "/weather",
  ALERTS: "/alerts",
  FARMERS: "/farmers",
  LEARN: "/learn",
  ABOUT: "/about",
  CONTACT: "/contact",
  ADMIN: "/sys-admin-dispatch-gate",
  ADMIN_PANEL: "/admin/control-panel-xyz",
};
