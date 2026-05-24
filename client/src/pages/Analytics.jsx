import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { ROUTES } from "../utils/constants";
import { t } from "../data/translations";

const PROVINCES = [
  "Kigali City", "Northern Province", "Southern Province",
  "Eastern Province", "Western Province",
];

const MOCK_ANALYTICS = {
  totalReports: 2847,
  pendingReports: 156,
  activeAlerts: 8,
  criticalAlerts: 2,
  resolvedReports: 2143,
  avgResponseTime: "4.2 hours",
};

const MOCK_REPORTS_BY_TYPE = [
  { type: "Flooding", typeRw: "Umwuzure", count: 892, color: "bg-blue-500" },
  { type: "Deforestation", typeRw: "Gutema amashyamba", count: 534, color: "bg-emerald-500" },
  { type: "Drought", typeRw: "Amapfa", count: 423, color: "bg-yellow-500" },
  { type: "Pollution", typeRw: "Umwanda", count: 345, color: "bg-red-500" },
  { type: "Landslide", typeRw: "Isuri", count: 267, color: "bg-orange-500" },
  { type: "Other", typeRw: "Ibindi", count: 386, color: "bg-gray-500" },
];

const MOCK_BY_PROVINCE = [
  { province: "Kigali City", count: 623 },
  { province: "Northern Province", count: 512 },
  { province: "Southern Province", count: 487 },
  { province: "Eastern Province", count: 645 },
  { province: "Western Province", count: 580 },
];

const MOCK_PREDICTIONS = [
  { month: "Jan", flood: 3, storm: 1, heatwave: 0, drought: 2 },
  { month: "Feb", flood: 4, storm: 2, heatwave: 0, drought: 1 },
  { month: "Mar", flood: 5, storm: 3, heatwave: 1, drought: 1 },
  { month: "Apr", flood: 6, storm: 2, heatwave: 0, drought: 0 },
  { month: "May", flood: 4, storm: 1, heatwave: 2, drought: 2 },
  { month: "Jun", flood: 2, storm: 1, heatwave: 3, drought: 3 },
];

const Analytics = () => {
  const { lang } = useLanguage();
  const isRw = lang === "KIN";
  const [selectedProvince, setSelectedProvince] = useState("All");

  const maxReports = Math.max(...MOCK_BY_PROVINCE.map((p) => p.count));
  const maxType = Math.max(...MOCK_REPORTS_BY_TYPE.map((r) => r.count));
  const maxPrediction = Math.max(
    ...MOCK_PREDICTIONS.flatMap((m) => [m.flood, m.storm, m.heatwave, m.drought])
  );

  return (
    <div className="min-h-screen bg-[#030712]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Link to={ROUTES.DASHBOARD} className="flex items-center justify-center w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-all">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
            </Link>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-white tracking-tight">{t("View Analytics", lang)}</h1>
              <p className="text-xs text-gray-500">{t("Climate Report", lang)}</p>
            </div>
          </div>
          <select
            value={selectedProvince}
            onChange={(e) => setSelectedProvince(e.target.value)}
            className="bg-white/5 border border-white/10 text-white text-sm rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
          >
            <option value="All" className="bg-gray-900">{isRw ? "Zose" : "All Provinces"}</option>
            {PROVINCES.map((p) => (
              <option key={p} value={p} className="bg-gray-900">{p}</option>
            ))}
          </select>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
          {[
            { label: isRw ? "Raporo zose" : "Total Reports", value: MOCK_ANALYTICS.totalReports.toLocaleString(), color: "text-emerald-400" },
            { label: isRw ? "Zitegereje" : "Pending", value: MOCK_ANALYTICS.pendingReports, color: "text-yellow-400" },
            { label: isRw ? "Zakemutse" : "Resolved", value: MOCK_ANALYTICS.resolvedReports.toLocaleString(), color: "text-blue-400" },
            { label: isRw ? "Impuruza zikiriho" : "Active Alerts", value: MOCK_ANALYTICS.activeAlerts, color: "text-orange-400" },
            { label: isRw ? "Zikomeye" : "Critical", value: MOCK_ANALYTICS.criticalAlerts, color: "text-red-400" },
            { label: isRw ? "Igihe cy'ibisubizo" : "Avg Response", value: MOCK_ANALYTICS.avgResponseTime, color: "text-purple-400" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4">
              <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">{stat.label}</p>
              <p className={`text-xl sm:text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">

          {/* Reports by Type */}
          <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5">
            <h2 className="text-sm font-semibold text-white mb-4">{isRw ? "Raporo kubwoko" : "Reports by Type"}</h2>
            <div className="space-y-3">
              {MOCK_REPORTS_BY_TYPE.map((r) => (
                <div key={r.type}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-400">{isRw ? r.typeRw : r.type}</span>
                    <span className="text-xs text-gray-500">{r.count}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${r.color} transition-all duration-500`}
                      style={{ width: `${(r.count / maxType) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Reports by Province */}
          <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5">
            <h2 className="text-sm font-semibold text-white mb-4">{isRw ? "Raporo ku ntara" : "Reports by Province"}</h2>
            <div className="space-y-3">
              {MOCK_BY_PROVINCE.map((p) => (
                <div key={p.province}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-400">{p.province}</span>
                    <span className="text-xs text-gray-500">{p.count}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                      style={{ width: `${(p.count / maxReports) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Prediction Trends */}
          <div className="lg:col-span-2 rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5">
            <h2 className="text-sm font-semibold text-white mb-4">{isRw ? "Ibyatangajwe" : "Prediction Trends"}</h2>
            <div className="overflow-x-auto">
              <div className="flex items-end space-x-3 min-w-[400px]" style={{ height: "160px" }}>
                {MOCK_PREDICTIONS.map((m) => (
                  <div key={m.month} className="flex-1 flex flex-col items-center">
                    <div className="w-full flex flex-col items-center justify-end" style={{ height: "140px" }}>
                      <div className="w-full flex items-end justify-center space-x-0.5">
                        <div className="w-3 bg-blue-500/80 rounded-t" style={{ height: `${(m.flood / maxPrediction) * 120}px` }} title={`Flood: ${m.flood}`} />
                        <div className="w-3 bg-yellow-500/80 rounded-t" style={{ height: `${(m.storm / maxPrediction) * 120}px` }} title={`Storm: ${m.storm}`} />
                        <div className="w-3 bg-red-500/80 rounded-t" style={{ height: `${(m.heatwave / maxPrediction) * 120}px` }} title={`Heatwave: ${m.heatwave}`} />
                        <div className="w-3 bg-orange-500/80 rounded-t" style={{ height: `${(m.drought / maxPrediction) * 120}px` }} title={`Drought: ${m.drought}`} />
                      </div>
                    </div>
                    <span className="text-[10px] text-gray-500 mt-1">{m.month}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center space-x-4 mt-3 pt-3 border-t border-white/[0.06]">
                {[
                  { label: "Flood", labelRw: "Umwuzure", color: "bg-blue-500" },
                  { label: "Storm", labelRw: "Umuyaga", color: "bg-yellow-500" },
                  { label: "Heatwave", labelRw: "Ubushyuhe", color: "bg-red-500" },
                  { label: "Drought", labelRw: "Amapfa", color: "bg-orange-500" },
                ].map((l) => (
                  <div key={l.label} className="flex items-center space-x-1.5">
                    <span className={`w-2 h-2 rounded-full ${l.color}`} />
                    <span className="text-[10px] text-gray-500">{isRw ? l.labelRw : l.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
