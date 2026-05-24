import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { MONTHLY_RAINFALL, MONTHLY_INCIDENTS } from "../data/climateAnalyticsMockData";

// ── Rainfall Chart ──
export function RainfallChart() {
  return (
    <div className="flex flex-col h-full">
      <h4 className="text-sm font-extrabold text-[#0F172A] mb-3">
        Monthly Rainfall (mm)
      </h4>
      <div className="flex-1 min-h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={MONTHLY_RAINFALL} margin={{ top: 4, right: 8, left: -12, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
            <XAxis
              dataKey="month"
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
              formatter={(value) => [`${value} mm`, "Rainfall"]}
              cursor={{ fill: "rgba(16, 185, 129, 0.06)" }}
            />
            <Bar dataKey="rainfall" radius={[5, 5, 0, 0]} maxBarSize={36}>
              {MONTHLY_RAINFALL.map((entry, index) => (
                <Cell
                  key={`rain-${index}`}
                  fill={index === 3 ? "#059669" : "#34D399"} // April (peak) darker
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// ── Incidents Chart ──
export function IncidentsChart() {
  return (
    <div className="flex flex-col h-full">
      <h4 className="text-sm font-extrabold text-[#0F172A] mb-3">
        Monthly Climate Incidents
      </h4>
      <div className="flex-1 min-h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={MONTHLY_INCIDENTS} margin={{ top: 4, right: 8, left: -12, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
            <XAxis
              dataKey="month"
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
              allowDecimals={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#F9FAFB",
                border: "1px solid #E5E7EB",
                borderRadius: "10px",
                fontSize: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              }}
              formatter={(value) => [`${value}`, "Incidents"]}
              cursor={{ fill: "rgba(239, 68, 68, 0.06)" }}
            />
            <Bar dataKey="incidents" radius={[5, 5, 0, 0]} maxBarSize={36}>
              {MONTHLY_INCIDENTS.map((entry, index) => (
                <Cell
                  key={`inc-${index}`}
                  fill={entry.incidents >= 10 ? "#EF4444" : "#10B981"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
