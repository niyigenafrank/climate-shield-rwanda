import { useState, useMemo } from "react";
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { BASELINE_TIMESERIES } from "../data/climateAnalyticsMockData";

const METRICS = [
  { key: "temp", label: "Temp", unit: "°C" },
  { key: "rain", label: "Rain", unit: "mm" },
  { key: "humidity", label: "Humidity", unit: "%" },
];

const TIMEFRAMES = ["Hourly", "Weekly", "Monthly"];

// Transform MON-SUN data so "today" (Sun) is the last point,
// plotting it against the full baseline week labels.
const EXTENDED_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const transformData = (metricKey) => {
  const keyMap = {
    temp: { today: "tempToday", prev: "tempPrev" },
    rain: { today: "rainToday", prev: "rainPrev" },
    humidity: { today: "humidityToday", prev: "humidityPrev" },
  };
  const { today: tKey, prev: pKey } = keyMap[metricKey];
  // Reorder: Mon → Tue (prev-only), Wed→Sat (both), Sun (today only)
  const ordered = [
    { label: "Mon", today: null, prev: BASELINE_TIMESERIES[0][pKey] },
    { label: "Tue", today: null, prev: BASELINE_TIMESERIES[1][pKey] },
    { label: "Wed", today: BASELINE_TIMESERIES[2][tKey], prev: BASELINE_TIMESERIES[2][pKey] },
    { label: "Thu", today: BASELINE_TIMESERIES[3][tKey], prev: BASELINE_TIMESERIES[3][pKey] },
    { label: "Fri", today: BASELINE_TIMESERIES[4][tKey], prev: BASELINE_TIMESERIES[4][pKey] },
    { label: "Sat", today: BASELINE_TIMESERIES[5][tKey], prev: BASELINE_TIMESERIES[5][pKey] },
    { label: "Sun", today: BASELINE_TIMESERIES[6][tKey], prev: null },
  ];
  return ordered.map((d) => ({
    label: d.label,
    today: d.today,
    prev: d.prev,
  }));
};

function MetricSwitchButton({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
        active
          ? "bg-emerald-500/12 text-emerald-700 border border-emerald-300"
          : "bg-white border border-gray-200 text-gray-500 hover:bg-gray-50"
      }`}
    >
      {children}
    </button>
  );
}

function TimeframeSwitchButton({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
        active
          ? "bg-emerald-500/12 text-emerald-700 border border-emerald-300"
          : "bg-white border border-gray-200 text-gray-500 hover:bg-gray-50"
      }`}
    >
      {children}
    </button>
  );
}

export default function TimeSeriesChart() {
  const [activeMetric, setActiveMetric] = useState("temp");
  const [activeTimeframe, setActiveTimeframe] = useState("Weekly");

  const chartData = useMemo(() => transformData(activeMetric), [activeMetric]);

  const seriesColorToday = "#34d399";
  const seriesColorPrev = "#86efac";

  return (
    <div className="relative w-full">
      {/* ── Header row: title + right filter controls ── */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <div>
          <h3 className="text-sm font-extrabold text-[#0F172A] tracking-tight">
            Weather Trends — Rwanda
          </h3>
          <p className="text-[11px] text-[#9CA3AF] mt-0.5">
            Today vs Previous Days — Baseline Week
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Metric switches */}
          <div className="flex items-center gap-1.5 bg-white rounded-full p-1 shadow-sm border border-gray-100">
            {METRICS.map((m) => (
              <MetricSwitchButton
                key={m.key}
                active={activeMetric === m.key}
                onClick={() => setActiveMetric(m.key)}
              >
                {m.label}
              </MetricSwitchButton>
            ))}
          </div>

          {/* Timeframe switches */}
          <div className="flex items-center gap-1 bg-white rounded-lg p-1 shadow-sm border border-gray-100">
            {TIMEFRAMES.map((tf) => (
              <TimeframeSwitchButton
                key={tf}
                active={activeTimeframe === tf}
                onClick={() => setActiveTimeframe(tf)}
              >
                {tf}
              </TimeframeSwitchButton>
            ))}
          </div>
        </div>
      </div>

      {/* ── Legend pill ── */}
      <div className="flex items-center gap-4 mb-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#6B7280]">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          Today
        </span>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#6B7280]">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-300" />
          Previous Days
        </span>
      </div>

      {/* ── Area chart ── */}
      <div className="w-full h-64 sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 4, right: 12, left: -8, bottom: 0 }}
          >
            <defs>
              <linearGradient id="todayFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10B981" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#10B981" stopOpacity={0.01} />
              </linearGradient>
              <linearGradient id="prevFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#86EFAC" stopOpacity={0.12} />
                <stop offset="100%" stopColor="#86EFAC" stopOpacity={0.01} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 12, fill: "#9CA3AF" }}
              axisLine={false}
              tickLine={false}
              dy={6}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "#9CA3AF" }}
              axisLine={false}
              tickLine={false}
              dx={-6}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#F9FAFB",
                border: "1px solid #E5E7EB",
                borderRadius: "10px",
                fontSize: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              }}
              formatter={(value, name) => {
                const metric = METRICS.find((m) => m.key === activeMetric);
                return [`${value}${metric?.unit || ""}`, name === "today" ? "Today" : "Previous"];
              }}
            />
            <Area
              type="monotone"
              dataKey="prev"
              name="prev"
              stroke={seriesColorPrev}
              strokeWidth={2}
              strokeDasharray="6 3"
              fill="url(#prevFill)"
              connectNulls={false}
            />
            <Area
              type="monotone"
              dataKey="today"
              name="today"
              stroke={seriesColorToday}
              strokeWidth={2.5}
              fill="url(#todayFill)"
              connectNulls={false}
            />
            <Legend />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
