export const provinces = [
  { name: "Kigali City", lat: -1.9441, lng: 30.0619, temp: 23, humidity: 58, condition: "Partly cloudy", aqi: 42 },
  { name: "Northern", lat: -1.5, lng: 29.9, temp: 18, humidity: 72, condition: "Light rain", aqi: 28 },
  { name: "Southern", lat: -2.6, lng: 29.7, temp: 21, humidity: 65, condition: "Cloudy", aqi: 35 },
  { name: "Eastern", lat: -1.8, lng: 30.5, temp: 25, humidity: 50, condition: "Sunny", aqi: 48 },
  { name: "Western", lat: -2.2, lng: 29.3, temp: 20, humidity: 68, condition: "Rain", aqi: 30 },
];

export const telemetry = [
  {
    label: "Forest Cover Index",
    value: "78.3",
    unit: "%",
    status: "warning",
    subtext: "NDVI shows 2.1% decline vs last month",
    icon: "tree",
  },
  {
    label: "Surface Temperature",
    value: "31.4",
    unit: "°C",
    status: "warning",
    subtext: "2.3°C above seasonal average in Eastern Province",
    icon: "sun",
  },
  {
    label: "Soil Moisture",
    value: "42",
    unit: "%",
    status: "critical",
    subtext: "Critically low in Kayonza — drought risk high",
    icon: "droplet",
  },
  {
    label: "Cloud Cover",
    value: "67",
    unit: "%",
    status: "normal",
    subtext: "Heavy cloud over Western Province",
    icon: "cloud",
  },
  {
    label: "Air Quality Index",
    value: "55",
    unit: " AQI",
    status: "warning",
    subtext: "Moderate — Kigali City showing elevated PM2.5",
    icon: "wind",
  },
  {
    label: "Water Bodies",
    value: "94.2",
    unit: "%",
    status: "normal",
    subtext: "Lake Kivu and Rweru at normal levels",
    icon: "water",
  },
];

export const satellitePasses = [
  { name: "Sentinel-2A", region: "Southern Province", time: "08:15 — 08:32 UTC", status: "completed" },
  { name: "Landsat-9", region: "Western Province & Lake Kivu", time: "09:42 — 10:01 UTC", status: "completed" },
  { name: "MODIS Terra", region: "Eastern Province", time: "10:18 — 10:35 UTC", status: "in_progress" },
  { name: "Sentinel-1B", region: "Northern Province", time: "12:00 — 12:18 UTC", status: "scheduled" },
];

export const aiInsights = [
  {
    icon: "alert",
    text: "**Northern Province** deforestation rate increased by 18% this quarter — 43 hectares of canopy loss detected.",
    color: "text-red-400",
  },
  {
    icon: "sun",
    text: "**Eastern Province** drought stress index critical — soil moisture below 25% in Kayonza and Gatsibo.",
    color: "text-amber-400",
  },
  {
    icon: "check",
    text: "**Lake Kivu** surface temperature stable at 23.4°C — water levels within normal seasonal range.",
    color: "text-emerald-400",
  },
];

export const climateIndicators = [
  { label: "NDVI", value: "0.74", color: "text-emerald-600" },
  { label: "Soil Moisture", value: "38%", color: "text-blue-600" },
  { label: "Land Surface Temp", value: "27°C", color: "text-amber-600" },
  { label: "Rainfall (24h)", value: "12mm", color: "text-cyan-600" },
  { label: "UV Index", value: "6.2", color: "text-orange-600" },
  { label: "Air Quality", value: "42", color: "text-emerald-600" },
];
