import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { t } from "../data/translations";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const districtsData = [
  {
    province: "Kigali City",
    provinceRw: "Umujyi wa Kigali",
    districts: [
      { name: "Gasabo", nameRw: "Gasabo", station: "Kigali" },
      { name: "Kicukiro", nameRw: "Kicukiro", station: "Kigali" },
      { name: "Nyarugenge", nameRw: "Nyarugenge", station: "Kigali" },
    ],
  },
  {
    province: "Northern Province",
    provinceRw: "Intara y'Amajyaruguru",
    districts: [
      { name: "Burera", nameRw: "Burera", station: "Musanze" },
      { name: "Gakenke", nameRw: "Gakenke", station: "Musanze" },
      { name: "Gicumbi", nameRw: "Gicumbi", station: "Musanze" },
      { name: "Musanze", nameRw: "Musanze", station: "Musanze" },
      { name: "Rulindo", nameRw: "Rulindo", station: "Musanze" },
    ],
  },
  {
    province: "Southern Province",
    provinceRw: "Intara y'Amajyepfo",
    districts: [
      { name: "Gisagara", nameRw: "Gisagara", station: "Huye" },
      { name: "Huye", nameRw: "Huye", station: "Huye" },
      { name: "Kamonyi", nameRw: "Kamonyi", station: "Huye" },
      { name: "Muhanga", nameRw: "Muhanga", station: "Huye" },
      { name: "Nyamagabe", nameRw: "Nyamagabe", station: "Huye" },
      { name: "Nyanza", nameRw: "Nyanza", station: "Huye" },
      { name: "Nyaruguru", nameRw: "Nyaruguru", station: "Huye" },
      { name: "Ruhango", nameRw: "Ruhango", station: "Huye" },
    ],
  },
  {
    province: "Eastern Province",
    provinceRw: "Intara y'Iburasirazuba",
    districts: [
      { name: "Bugesera", nameRw: "Bugesera", station: "Nyagatare" },
      { name: "Gatsibo", nameRw: "Gatsibo", station: "Nyagatare" },
      { name: "Kayonza", nameRw: "Kayonza", station: "Nyagatare" },
      { name: "Kirehe", nameRw: "Kirehe", station: "Nyagatare" },
      { name: "Ngoma", nameRw: "Ngoma", station: "Nyagatare" },
      { name: "Nyagatare", nameRw: "Nyagatare", station: "Nyagatare" },
      { name: "Rwamagana", nameRw: "Rwamagana", station: "Nyagatare" },
    ],
  },
  {
    province: "Western Province",
    provinceRw: "Intara y'Uburengerazuba",
    districts: [
      { name: "Karongi", nameRw: "Karongi", station: "Rubavu" },
      { name: "Ngororero", nameRw: "Ngororero", station: "Rubavu" },
      { name: "Nyabihu", nameRw: "Nyabihu", station: "Rubavu" },
      { name: "Nyamasheke", nameRw: "Nyamasheke", station: "Rubavu" },
      { name: "Rubavu", nameRw: "Rubavu", station: "Rubavu" },
      { name: "Rusizi", nameRw: "Rusizi", station: "Rubavu" },
      { name: "Rutsiro", nameRw: "Rutsiro", station: "Rubavu" },
    ],
  },
];

const stationData = {
  Kigali: {
    temp: 26, humidity: 65, wind: 8, condition: "Overcast", conditionRw: "Igicu",
    rain: 4.1, uv: 8.25,
    dayForecast: [
      { day: "Sunday", dayShort: "Sun", icon: "cloud-rain", high: 26, low: 14, rain: 40 },
      { day: "Monday", dayShort: "Mon", icon: "cloud-rain", high: 25, low: 14, rain: 55 },
      { day: "Tuesday", dayShort: "Tue", icon: "cloud-rain", high: 24, low: 14, rain: 75 },
      { day: "Wednesday", dayShort: "Wed", icon: "cloud-rain", high: 25, low: 14, rain: 80 },
      { day: "Thursday", dayShort: "Thu", icon: "cloud-rain", high: 24, low: 15, rain: 70 },
      { day: "Friday", dayShort: "Fri", icon: "cloud-rain", high: 24, low: 14, rain: 65 },
      { day: "Saturday", dayShort: "Sat", icon: "cloud-sun", high: 25, low: 14, rain: 35 },
    ],
    weekData: [
      { day: "Sun", temp: 26, rain: 4.1, humidity: 65 },
      { day: "Mon", temp: 25, rain: 5.6, humidity: 72 },
      { day: "Tue", temp: 24, rain: 7.8, humidity: 78 },
      { day: "Wed", temp: 25, rain: 10.3, humidity: 75 },
      { day: "Thu", temp: 24, rain: 7.8, humidity: 76 },
      { day: "Fri", temp: 24, rain: 8.0, humidity: 74 },
      { day: "Sat", temp: 25, rain: 4.0, humidity: 68 },
    ],
  },
  Musanze: {
    temp: 19, humidity: 68, wind: 8, condition: "Partly cloudy", conditionRw: "Igicu n'izuba",
    rain: 2.1, uv: 7.7,
    dayForecast: [
      { day: "Sunday", dayShort: "Sun", icon: "cloud-sun", high: 19, low: 11, rain: 20 },
      { day: "Monday", dayShort: "Mon", icon: "cloud-rain", high: 18, low: 11, rain: 35 },
      { day: "Tuesday", dayShort: "Tue", icon: "cloud-rain", high: 19, low: 12, rain: 50 },
      { day: "Wednesday", dayShort: "Wed", icon: "cloud-rain", high: 18, low: 12, rain: 55 },
      { day: "Thursday", dayShort: "Thu", icon: "cloud-rain", high: 18, low: 13, rain: 45 },
      { day: "Friday", dayShort: "Fri", icon: "cloud-sun", high: 19, low: 12, rain: 30 },
      { day: "Saturday", dayShort: "Sat", icon: "cloud-sun", high: 18, low: 12, rain: 25 },
    ],
    weekData: [
      { day: "Sun", temp: 19, rain: 2.1, humidity: 68 },
      { day: "Mon", temp: 18, rain: 3.5, humidity: 72 },
      { day: "Tue", temp: 19, rain: 5.0, humidity: 75 },
      { day: "Wed", temp: 18, rain: 5.5, humidity: 78 },
      { day: "Thu", temp: 18, rain: 4.5, humidity: 76 },
      { day: "Fri", temp: 19, rain: 3.0, humidity: 70 },
      { day: "Sat", temp: 18, rain: 2.5, humidity: 72 },
    ],
  },
  Huye: {
    temp: 21, humidity: 59, wind: 7, condition: "Overcast", conditionRw: "Igicu",
    rain: 3.2, uv: 8.45,
    dayForecast: [
      { day: "Sunday", dayShort: "Sun", icon: "cloud-rain", high: 24, low: 13, rain: 35 },
      { day: "Monday", dayShort: "Mon", icon: "cloud-rain", high: 24, low: 13, rain: 45 },
      { day: "Tuesday", dayShort: "Tue", icon: "cloud-rain", high: 25, low: 13, rain: 55 },
      { day: "Wednesday", dayShort: "Wed", icon: "cloud-rain", high: 26, low: 14, rain: 60 },
      { day: "Thursday", dayShort: "Thu", icon: "cloud-sun", high: 25, low: 14, rain: 40 },
      { day: "Friday", dayShort: "Fri", icon: "cloud-sun", high: 25, low: 14, rain: 35 },
      { day: "Saturday", dayShort: "Sat", icon: "cloud-sun", high: 25, low: 14, rain: 30 },
    ],
    weekData: [
      { day: "Sun", temp: 24, rain: 3.2, humidity: 59 },
      { day: "Mon", temp: 24, rain: 4.5, humidity: 62 },
      { day: "Tue", temp: 25, rain: 5.5, humidity: 65 },
      { day: "Wed", temp: 26, rain: 6.0, humidity: 60 },
      { day: "Thu", temp: 25, rain: 4.0, humidity: 58 },
      { day: "Fri", temp: 25, rain: 3.5, humidity: 55 },
      { day: "Sat", temp: 25, rain: 3.0, humidity: 56 },
    ],
  },
  Nyagatare: {
    temp: 25, humidity: 47, wind: 9, condition: "Overcast", conditionRw: "Igicu",
    rain: 1.5, uv: 8.25,
    dayForecast: [
      { day: "Sunday", dayShort: "Sun", icon: "cloud-rain", high: 28, low: 16, rain: 25 },
      { day: "Monday", dayShort: "Mon", icon: "cloud-rain", high: 28, low: 16, rain: 30 },
      { day: "Tuesday", dayShort: "Tue", icon: "cloud-rain", high: 28, low: 16, rain: 35 },
      { day: "Wednesday", dayShort: "Wed", icon: "cloud-rain", high: 29, low: 16, rain: 40 },
      { day: "Thursday", dayShort: "Thu", icon: "cloud-sun", high: 29, low: 17, rain: 25 },
      { day: "Friday", dayShort: "Fri", icon: "cloud-sun", high: 29, low: 17, rain: 20 },
      { day: "Saturday", dayShort: "Sat", icon: "cloud-sun", high: 29, low: 17, rain: 15 },
    ],
    weekData: [
      { day: "Sun", temp: 28, rain: 1.5, humidity: 47 },
      { day: "Mon", temp: 28, rain: 3.0, humidity: 50 },
      { day: "Tue", temp: 28, rain: 3.5, humidity: 52 },
      { day: "Wed", temp: 29, rain: 4.0, humidity: 48 },
      { day: "Thu", temp: 29, rain: 2.5, humidity: 45 },
      { day: "Fri", temp: 29, rain: 2.0, humidity: 44 },
      { day: "Sat", temp: 29, rain: 1.5, humidity: 46 },
    ],
  },
  Rubavu: {
    temp: 26, humidity: 48, wind: 4, condition: "Partly cloudy", conditionRw: "Igicu n'izuba",
    rain: 2.8, uv: 6.9,
    dayForecast: [
      { day: "Sunday", dayShort: "Sun", icon: "cloud-sun", high: 26, low: 19, rain: 25 },
      { day: "Monday", dayShort: "Mon", icon: "cloud-sun", high: 26, low: 19, rain: 30 },
      { day: "Tuesday", dayShort: "Tue", icon: "cloud-rain", high: 26, low: 19, rain: 45 },
      { day: "Wednesday", dayShort: "Wed", icon: "cloud-rain", high: 27, low: 20, rain: 50 },
      { day: "Thursday", dayShort: "Thu", icon: "cloud-rain", high: 27, low: 20, rain: 40 },
      { day: "Friday", dayShort: "Fri", icon: "cloud-sun", high: 28, low: 20, rain: 30 },
      { day: "Saturday", dayShort: "Sat", icon: "cloud-sun", high: 27, low: 20, rain: 25 },
    ],
    weekData: [
      { day: "Sun", temp: 26, rain: 2.8, humidity: 48 },
      { day: "Mon", temp: 26, rain: 3.0, humidity: 50 },
      { day: "Tue", temp: 26, rain: 4.5, humidity: 55 },
      { day: "Wed", temp: 27, rain: 5.0, humidity: 52 },
      { day: "Thu", temp: 27, rain: 4.0, humidity: 50 },
      { day: "Fri", temp: 28, rain: 3.0, humidity: 48 },
      { day: "Sat", temp: 27, rain: 2.5, humidity: 49 },
    ],
  },
};

const conditionIcons = {
  "Overcast": (
    <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
    </svg>
  ),
  "Partly cloudy": (
    <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
    </svg>
  ),
  "Light rain": (
    <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 19.5v-1.5M12 20.25v-2.25m3.75 2.25v-1.5" />
    </svg>
  ),
  "Rain": (
    <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 19.5v-1.5M12 20.25v-2.25m3.75 2.25v-1.5" />
    </svg>
  ),
  "Sunny": (
    <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
    </svg>
  ),
  "Heavy rain": (
    <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 19.5v-1.5M12 20.25v-2.25m3.75 2.25v-1.5" />
    </svg>
  ),
};

const aqiData = {
  Kigali:    { aqi: 72,  pm25: 28, pm10: 45, o3: 32, no2: 18, level: "Moderate",   levelRw: "Birihari",         levelColor: "text-amber-400",  bgColor: "bg-amber-500/10",  borderColor: "border-amber-500/30" },
  Musanze:   { aqi: 35,  pm25: 10, pm10: 18, o3: 22, no2: 8,  level: "Good",       levelRw: "Byiza neza",       levelColor: "text-emerald-400", bgColor: "bg-emerald-500/10", borderColor: "border-emerald-500/30" },
  Huye:      { aqi: 58,  pm25: 22, pm10: 38, o3: 28, no2: 14, level: "Moderate",   levelRw: "Birihari",         levelColor: "text-amber-400",  bgColor: "bg-amber-500/10",  borderColor: "border-amber-500/30" },
  Nyagatare: { aqi: 89,  pm25: 42, pm10: 65, o3: 38, no2: 25, level: "Unhealthy",  levelRw: "Biteye akaga",     levelColor: "text-red-400",    bgColor: "bg-red-500/10",    borderColor: "border-red-500/30" },
  Rubavu:    { aqi: 45,  pm25: 16, pm10: 28, o3: 25, no2: 10, level: "Good",       levelRw: "Byiza neza",       levelColor: "text-emerald-400", bgColor: "bg-emerald-500/10", borderColor: "border-emerald-500/30" },
};

const uvData = {
  Kigali:    { index: 8,  level: "Very High", levelRw: "Buriya cyane",       descEn: "Avoid sun 11 AM–3 PM",             descRw: "Wirinde izuba saa kumi n'umwe kugeza saa kumi n'itatu" },
  Musanze:   { index: 5,  level: "Moderate",  levelRw: "Biri hagati",        descEn: "Wear hat & sunscreen",              descRw: "Wambare ifu na loti y'izuba" },
  Huye:      { index: 7,  level: "High",      levelRw: "Biri hejuru",        descEn: "Limit midday exposure",             descRw: "Gabanya igihe wamarana kw'izuba" },
  Nyagatare: { index: 10, level: "Extreme",   levelRw: "Biteye akaga cyane", descEn: "Stay indoors if possible",          descRw: "Gumana mu nzu niba bishoboka" },
  Rubavu:    { index: 9,  level: "Very High", levelRw: "Buriya cyane",       descEn: "Wear sunscreen SPF 50+",            descRw: "Wambare loti y'izuba SPF 50+" },
};

const sunData = {
  Kigali:    { sunrise: "05:48", sunset: "18:15", dayLen: "12h 27m" },
  Musanze:   { sunrise: "05:45", sunset: "18:18", dayLen: "12h 33m" },
  Huye:      { sunrise: "05:49", sunset: "18:12", dayLen: "12h 23m" },
  Nyagatare: { sunrise: "05:42", sunset: "18:21", dayLen: "12h 39m" },
  Rubavu:    { sunrise: "05:50", sunset: "18:10", dayLen: "12h 20m" },
};

const precipData = {
  Kigali:    [15, 40, 75, 60, 35, 20, 10, 5],
  Musanze:   [10, 25, 45, 40, 25, 15, 8,  3],
  Huye:      [20, 45, 70, 65, 40, 25, 15, 8],
  Nyagatare: [5,  15, 30, 25, 15, 8,  5,  2],
  Rubavu:    [25, 55, 80, 70, 50, 30, 18, 10],
};
const precipHours = ["Now","9AM","12PM","3PM","6PM","9PM","12AM","3AM"];

const weekDayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const Weather = () => {
  const { lang } = useLanguage();
  const [selectedProvinceIdx, setSelectedProvinceIdx] = useState(0);
  const [selectedDistrictIdx, setSelectedDistrictIdx] = useState(0);
  const [chartMetric, setChartMetric] = useState("temp");

  const province = "Kigali City";

  const currentProvince = districtsData[selectedProvinceIdx];
  const currentDistrict = currentProvince.districts[selectedDistrictIdx];
  const station = stationData[currentDistrict.station];

  const today = new Date();
  const todayName = weekDayNames[today.getDay()];
  const todayDate = `${monthNames[today.getMonth()]} ${today.getDate()}, ${today.getFullYear()}`;

  const chartData = station.weekData;
  const isRw = lang === "KIN";

  return (
    <div className="min-h-screen bg-[#030712] text-gray-100">
      {/* Main */}
      <main className="pt-16">
        {/* Hero */}
        <section className="relative overflow-hidden" style={{ background: "radial-gradient(ellipse at 30% 20%, #052e1e 0%, #030712 60%)" }}>
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -right-32 -top-32 w-[500px] h-[500px] rounded-full bg-emerald-900/20 blur-[120px]" />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-3 py-1 mb-4">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 animate-ping opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                  </span>
                  <span className="text-[11px] font-medium text-emerald-400 tracking-wider">
                    {isRw ? "SATELLITE IBIHE" : "SATELLITE WEATHER"}
                  </span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight tracking-tight">
                  {isRw ? "Ibihe bya Satellite" : "Satellite Weather Monitor"}
                </h1>
                <p className="text-sm text-gray-400 mt-2 max-w-xl">
                  {isRw ? "Kurikirana ibihe bya satellite mu Rwanda" : "Real-time satellite weather tracking across Rwanda"}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <div className="px-4 py-2 rounded-xl border border-white/[0.08] bg-white/[0.03] text-center">
                  <p className="text-[10px] text-gray-500 uppercase tracking-wider">{isRw ? "Ubushyuhe" : "Temp"}</p>
                  <p className="text-2xl font-bold text-white mt-0.5">{station.temp}°C</p>
                </div>
                <div className="px-4 py-2 rounded-xl border border-white/[0.08] bg-white/[0.03] text-center">
                  <p className="text-[10px] text-gray-500 uppercase tracking-wider">{isRw ? "Umuyaga" : "Wind"}</p>
                  <p className="text-2xl font-bold text-cyan-400 mt-0.5">{station.wind} <span className="text-sm text-gray-500 font-normal">km/h</span></p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Location Selector */}
        <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="bg-white/[0.02] border border-white/[0.08] rounded-2xl p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1.5">{isRw ? "Intara" : "Province"}</p>
                <div className="flex flex-wrap gap-2">
                  {districtsData.map((p, i) => (
                    <button
                      key={i}
                      onClick={() => { setSelectedProvinceIdx(i); setSelectedDistrictIdx(0); }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        selectedProvinceIdx === i
                          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                          : "bg-white/[0.03] text-gray-400 border border-white/[0.06] hover:text-white"
                      }`}
                    >
                      {isRw ? p.provinceRw : p.province}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex-1">
                <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1.5">{isRw ? "Akarere" : "District"}</p>
                <div className="flex flex-wrap gap-2">
                  {currentProvince.districts.map((d, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedDistrictIdx(i)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        selectedDistrictIdx === i
                          ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                          : "bg-white/[0.03] text-gray-400 border border-white/[0.06] hover:text-white"
                      }`}
                    >
                      {isRw ? d.nameRw : d.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Current Conditions Grid */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Condition Card */}
            <div className="lg:col-span-2 bg-white/[0.02] border border-white/[0.08] rounded-2xl p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <p className="text-[10px] text-gray-500 uppercase tracking-wider">{isRw ? "IBIHE BY'UBU" : "CURRENT CONDITIONS"}</p>
                  <p className="text-xs text-gray-600 mt-1">{todayName}, {todayDate}</p>
                </div>
                <div className="text-right">
                  <p className="text-4xl font-black text-white">{station.temp}°C</p>
                  <p className="text-xs text-gray-500">{isRw ? station.conditionRw : station.condition}</p>
                </div>
              </div>
              <div className="flex items-center justify-center py-4 text-emerald-400/80">
                {conditionIcons[station.condition] || conditionIcons["Overcast"]}
              </div>
              <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-white/[0.06]">
                <div className="text-center">
                  <p className="text-[10px] text-gray-500">{isRw ? "Ubuhehere" : "Humidity"}</p>
                  <p className="text-lg font-bold text-cyan-400">{station.humidity}%</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-gray-500">{isRw ? "Umuyaga" : "Wind"}</p>
                  <p className="text-lg font-bold text-white">{station.wind} km/h</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-gray-500">{isRw ? "Imvura" : "Rain"}</p>
                  <p className="text-lg font-bold text-blue-400">{station.rain} mm</p>
                </div>
              </div>
            </div>

            {/* Side Cards */}
            <div className="space-y-4">
              {/* Sun Times */}
              <div className="bg-white/[0.02] border border-white/[0.08] rounded-2xl p-5">
                <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-3">{isRw ? "IZUBA" : "SUN TIMES"}</p>
                <div className="flex items-center justify-between">
                  <div className="text-center">
                    <p className="text-[10px] text-gray-500">{isRw ? "Umuseke" : "Sunrise"}</p>
                    <p className="text-base font-bold text-amber-400">{sunData[currentDistrict.station].sunrise}</p>
                  </div>
                  <div className="w-px h-10 bg-white/[0.06]" />
                  <div className="text-center">
                    <p className="text-[10px] text-gray-500">{isRw ? "Izure" : "Sunset"}</p>
                    <p className="text-base font-bold text-orange-400">{sunData[currentDistrict.station].sunset}</p>
                  </div>
                  <div className="w-px h-10 bg-white/[0.06]" />
                  <div className="text-center">
                    <p className="text-[10px] text-gray-500">{isRw ? "Umunsi" : "Day"}</p>
                    <p className="text-base font-bold text-emerald-400">{sunData[currentDistrict.station].dayLen}</p>
                  </div>
                </div>
              </div>

              {/* UV Index */}
              <div className="bg-white/[0.02] border border-white/[0.08] rounded-2xl p-5">
                <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-3">{isRw ? "UVA" : "UV INDEX"}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-3xl font-black text-white">{uvData[currentDistrict.station].index}</p>
                    <p className="text-xs font-medium text-amber-400">{isRw ? uvData[currentDistrict.station].levelRw : uvData[currentDistrict.station].level}</p>
                  </div>
                  <p className="text-[11px] text-gray-400 max-w-[140px] text-right leading-relaxed">
                    {isRw ? uvData[currentDistrict.station].descRw : uvData[currentDistrict.station].descEn}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7-Day Forecast */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-8">
          <div className="bg-white/[0.02] border border-white/[0.08] rounded-2xl p-5 sm:p-6">
            <h2 className="text-sm font-bold text-white mb-5">{isRw ? "ITEGANYAGIHE RY'ICYUMWERU" : "7-DAY FORECAST"}</h2>
            <div className="grid grid-cols-7 gap-2">
              {station.dayForecast.map((day, i) => (
                <div key={i} className="text-center p-2 rounded-xl hover:bg-white/[0.03] transition-colors">
                  <p className="text-[10px] text-gray-500 font-medium">{day.dayShort}</p>
                  <div className="my-2 flex justify-center text-gray-400">
                    {conditionIcons["Overcast"]}
                  </div>
                  <p className="text-xs font-bold text-white">{day.high}°</p>
                  <p className="text-[10px] text-gray-600">{day.low}°</p>
                  <p className="text-[10px] text-blue-400 mt-1">{day.rain}%</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Charts */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Temperature Chart */}
          <div className="bg-white/[0.02] border border-white/[0.08] rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-sm font-bold text-white">{isRw ? "UBUSHYUHE BWO MURI IKI CYUMWERU" : "WEEKLY TEMPERATURE"}</h2>
              <div className="flex rounded-lg border border-white/10 overflow-hidden">
                <button onClick={() => setChartMetric("temp")} className={`px-2 py-1 text-[10px] font-medium ${chartMetric === "temp" ? "bg-emerald-500 text-white" : "text-gray-500"}`}>°C</button>
                <button onClick={() => setChartMetric("rain")} className={`px-2 py-1 text-[10px] font-medium ${chartMetric === "rain" ? "bg-emerald-500 text-white" : "text-gray-500"}`}>mm</button>
                <button onClick={() => setChartMetric("humidity")} className={`px-2 py-1 text-[10px] font-medium ${chartMetric === "humidity" ? "bg-emerald-500 text-white" : "text-gray-500"}`}>%</button>
              </div>
            </div>
            <div className="h-56" style={{ minWidth: 0, minHeight: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: "#111827", border: "1px solid #1f2937", borderRadius: "10px", fontSize: 13, color: "#f9fafb" }} />
                  <Line type="monotone" dataKey={chartMetric} stroke="#10b981" strokeWidth={2.5} dot={{ fill: "#10b981", r: 4 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Rain Probability Chart */}
          <div className="bg-white/[0.02] border border-white/[0.08] rounded-2xl p-5 sm:p-6">
            <h2 className="text-sm font-bold text-white mb-5">{isRw ? "IGITONDO CYA IMVURA" : "RAIN PROBABILITY"}</h2>
            <div className="h-56" style={{ minWidth: 0, minHeight: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={precipData[currentDistrict.station].map((v, i) => ({ time: precipHours[i], rain: v }))} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="time" tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: "#111827", border: "1px solid #1f2937", borderRadius: "10px", fontSize: 13, color: "#f9fafb" }} />
                  <Bar dataKey="rain" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* AQI + Air Quality */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-12">
          <div className="bg-white/[0.02] border border-white/[0.08] rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-sm font-bold text-white">{isRw ? "UBUZIMA BW'IKIRERE" : "AIR QUALITY INDEX"}</h2>
              <span className={`text-[10px] font-semibold px-2 py-1 rounded-full ${aqiData[currentDistrict.station].bgColor} ${aqiData.currentLevelColor || "text-gray-400"} border ${aqiData[currentDistrict.station].borderColor}`}>
                {isRw ? aqiData[currentDistrict.station].levelRw : aqiData[currentDistrict.station].level}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3 text-center">
                <p className="text-[10px] text-gray-500">AQI</p>
                <p className={`text-xl font-bold mt-1 ${aqiData[currentDistrict.station].levelColor}`}>{aqiData[currentDistrict.station].aqi}</p>
              </div>
              <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3 text-center">
                <p className="text-[10px] text-gray-500">PM2.5</p>
                <p className="text-xl font-bold text-white mt-1">{aqiData[currentDistrict.station].pm25}</p>
              </div>
              <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3 text-center">
                <p className="text-[10px] text-gray-500">PM10</p>
                <p className="text-xl font-bold text-white mt-1">{aqiData[currentDistrict.station].pm10}</p>
              </div>
              <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3 text-center">
                <p className="text-[10px] text-gray-500">O₃</p>
                <p className="text-xl font-bold text-white mt-1">{aqiData[currentDistrict.station].o3}</p>
              </div>
              <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3 text-center">
                <p className="text-[10px] text-gray-500">NO₂</p>
                <p className="text-xl font-bold text-white mt-1">{aqiData[currentDistrict.station].no2}</p>
              </div>
            </div>
          </div>
        </section>

        <div className="h-8" />
      </main>

      <style>{`
        @keyframes spin_8s_linear_infinite {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Weather;
