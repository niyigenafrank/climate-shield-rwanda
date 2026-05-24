export const KPI_METRICS = [
  {
    id: "avg-temp",
    label: "Avg Monthly Temp",
    value: "20.6°C",
    trend: "+0.4°C",
    trendUp: true,
    badgeIcon: "thermometer",
    badgeColor: "bg-emerald-500",
  },
  {
    id: "total-rainfall",
    label: "Total Rainfall",
    value: "953mm",
    trend: "+12%",
    trendUp: true,
    badgeIcon: "cloud",
    badgeColor: "bg-emerald-400",
  },
  {
    id: "incidents",
    label: "Climate Incidents",
    value: "82",
    trend: "-3%",
    trendUp: false,
    badgeIcon: "alertTriangle",
    badgeColor: "bg-emerald-500",
  },
  {
    id: "ai-accuracy",
    label: "AI Accuracy",
    value: "97.3%",
    trend: "+0.8%",
    trendUp: true,
    badgeIcon: "microchip",
    badgeColor: "bg-emerald-500",
  },
];

// ── Baseline week timeseries ──
// Each day maps Temp (°C), Rain (mm), Humidity (%)
export const BASELINE_TIMESERIES = [
  { day: "Mon", tempToday: 20.6, tempPrev: 19.2, rainToday: 4.2, rainPrev: 6.1, humidityToday: 72, humidityPrev: 68 },
  { day: "Tue", tempToday: 21.1, tempPrev: 19.8, rainToday: 2.8, rainPrev: 5.5, humidityToday: 70, humidityPrev: 66 },
  { day: "Wed", tempToday: 20.8, tempPrev: 20.1, rainToday: 5.6, rainPrev: 4.8, humidityToday: 74, humidityPrev: 70 },
  { day: "Thu", tempToday: 20.3, tempPrev: 19.6, rainToday: 3.1, rainPrev: 7.2, humidityToday: 71, humidityPrev: 69 },
  { day: "Fri", tempToday: 20.9, tempPrev: 20.4, rainToday: 1.8, rainPrev: 3.9, humidityToday: 68, humidityPrev: 72 },
  { day: "Sat", tempToday: 21.2, tempPrev: 20.0, rainToday: 2.4, rainPrev: 8.0, humidityToday: 73, humidityPrev: 71 },
  { day: "Sun", tempToday: 20.6, tempPrev: 19.5, rainToday: 0.9, rainPrev: 4.5, humidityToday: 69, humidityPrev: 67 },
];

// ── Monthly rainfall (mm) Jan → Dec ──
export const MONTHLY_RAINFALL = [
  { month: "Jan", rainfall: 45 },
  { month: "Feb", rainfall: 55 },
  { month: "Mar", rainfall: 120 },
  { month: "Apr", rainfall: 180 },
  { month: "May", rainfall: 95 },
  { month: "Jun", rainfall: 18 },
  { month: "Jul", rainfall: 12 },
  { month: "Aug", rainfall: 15 },
  { month: "Sep", rainfall: 35 },
  { month: "Oct", rainfall: 85 },
  { month: "Nov", rainfall: 110 },
  { month: "Dec", rainfall: 83 },
];

// ── Monthly climate incidents Jan → Dec ──
// < 10 → normal green, >= 10 → alert red
export const MONTHLY_INCIDENTS = [
  { month: "Jan", incidents: 4 },
  { month: "Feb", incidents: 5 },
  { month: "Mar", incidents: 9 },
  { month: "Apr", incidents: 13 },
  { month: "May", incidents: 11 },
  { month: "Jun", incidents: 8 },
  { month: "Jul", incidents: 6 },
  { month: "Aug", incidents: 7 },
  { month: "Sep", incidents: 12 },
  { month: "Oct", incidents: 10 },
  { month: "Nov", incidents: 9 },
  { month: "Dec", incidents: 5 },
];

// ── Regional incidents (Rwanda provinces) ──
export const REGIONAL_INCIDENTS = [
  { province: "Northern Province", incidents: 28, percentage: 34 },
  { province: "Western Province", incidents: 22, percentage: 27 },
  { province: "Kigali City", incidents: 15, percentage: 18 },
  { province: "Eastern Province", incidents: 10, percentage: 12 },
  { province: "Southern Province", incidents: 7, percentage: 9 },
];
