import { Link } from "react-router-dom";
import { ROUTES } from "../utils/constants";
import MetricCard from "./ClimateAnalytics/MetricCard";
import { TimeSeriesChart } from "./ClimateAnalytics/TimeSeriesChart";
import { RainfallChart, IncidentsChart } from "./ClimateAnalytics/SecondaryAnalyticsRow";
import RegionalIncidentTracker from "./ClimateAnalytics/RegionalIncidentTracker";
import { KPI_METRICS } from "../data/climateAnalyticsMockData";

const ClimateAnalytics = () => {
  return (
    <div
      className="min-h-screen pb-12"
      style={{ backgroundColor: NAV_THEME.surface.pageBg, color: NAV_THEME.text.high }}
    >
      {/* ══════════════════════ TOP NAV ══════════════════════ */}
      <header className="sticky top-0 z-50 border-b backdrop-blur-xl"
        style={{ backgroundColor: `${NAV_THEME.surface.navBg}F0`, borderColor: NAV_THEME.surface.border }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            {/* Left: breadcrumb */}
            <div className="flex items-center gap-2 min-w-0">
              <Link
                to={ROUTES.DASHBOARD}
                className="shrink-0 flex items-center justify-center w-8 h-8 rounded-lg hover:bg-white/[0.06] transition-colors"
                style={{ color: NAV_THEME.text.medium }}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
              </Link>
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="hidden sm:inline text-xs font-medium truncate" style={{ color: NAV_THEME.text.muted }}>
                  Climate Rwanda Shield
                </span>
                <span className="text-xs shrink-0" style={{ color: NAV_THEME.text.muted }}>/</span>
                <span className="text-xs font-bold truncate" style={{ color: NAV_THEME.brand.primary }}>
                  Climate Analytics
                </span>
              </div>
            </div>

            {/* Right: live badge + admin link */}
            <div className="flex items-center gap-2">
              <div
                className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full border"
                style={{ backgroundColor: NAV_THEME.brand.primaryBg, borderColor: `${NAV_THEME.brand.primary}44` }}
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 animate-ping opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span className="text-[10px] font-semibold tracking-wider" style={{ color: NAV_THEME.brand.primaryLight }}>
                  LIVE FEED
                </span>
              </div>

              <Link
                to={ROUTES.ADMIN_PANEL}
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold border transition-all hover:bg-white/[0.06]"
                style={{
                  color: NAV_THEME.brand.primaryLight,
                  borderColor: `${NAV_THEME.brand.primary}44`,
                  backgroundColor: `${NAV_THEME.brand.primaryBg}60`,
                }}
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94A9.84 9.84 0 019 2.25c1.09 0 2.118.222 3.032.62a9.85 9.85 0 011.214.932A9.85 9.85 0 0116 8.59c0 .203-.02.405-.06.602a9.85 9.85 0 01-.706.99A9.86 9.86 0 0120 20.06c0 .515-.062 1.022-.185 1.518A5.983 5.983 0 0113.29 21.5c-.288 0-.574-.014-.857-.044a4.954 4.954 0 01-.91-1.326 5.986 5.986 0 01-1.317-2.28A9.62 9.62 0 018.75 17.28a9.65 9.65 0 01-1.157-3.174 4.96 4.96 0 01-.657-1.72 5.915 5.915 0 01-.113-1.44 4.97 4.97 0 01.724-.726 5.914 5.914 0 013.006-2.063" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 8.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM9.094 14.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                </svg>
                Admin
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">

        {/* ══════════════════════ PAGE HEADER ══════════════════════ */}
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight" style={{ color: NAV_THEME.text.white }}>
            Climate Analytics
          </h1>
          <p className="text-sm" style={{ color: NAV_THEME.text.medium }}>
            Rwanda — Weather Trends &amp; Incident Monitoring
          </p>
        </div>

        {/* ══════════════════════ KPI RIBBON ══════════════════════ */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {KPI_METRICS.map((m, i) => (
            <MetricCard key={m.id} {...m} index={i} />
          ))}
        </section>

        {/* ══════════════════════ WEATHER TRENDS CHART ══════════════════════ */}
        <section
          className="rounded-2xl border p-5 sm:p-6"
          style={{
            backgroundColor: NAV_THEME.surface.cardBg,
            borderColor: NAV_THEME.surface.border,
            animation: "fadeInUp 0.45s ease-out 0.28s both",
          }}
        >
          <TimeSeriesChart />
        </section>

        {/* ══════════════════════ SECONDARY ANALYTICS ROW ══════════════════════ */}
        <section
          className="grid lg:grid-cols-2 gap-5"
          style={{ animation: "fadeInUp 0.45s ease-out 0.44s both" }}
        >
          {/* Left — Monthly Rainfall */}
          <div
            className="rounded-2xl border p-5 sm:p-6"
            style={{ backgroundColor: NAV_THEME.surface.cardBg, borderColor: NAV_THEME.surface.border }}
          >
            <RainfallChart />
          </div>

          {/* Right — Monthly Incidents */}
          <div
            className="rounded-2xl border p-5 sm:p-6"
            style={{ backgroundColor: NAV_THEME.surface.cardBg, borderColor: NAV_THEME.surface.border }}
          >
            <IncidentsChart />

            {/* Legend for incidents */}
            <div className="flex items-center gap-5 mt-3 pt-3" style={{ borderTop: `1px solid ${NAV_THEME.surface.divider}` }}>
              <span className="inline-flex items-center gap-1.5 text-[11px]" style={{ color: NAV_THEME.text.muted }}>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                Normal (&lt;10)
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px]" style={{ color: NAV_THEME.text.muted }}>
                <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                High (&ge;10)
              </span>
            </div>
          </div>
        </section>

        {/* ══════════════════════ REGIONAL INCIDENT TRACKER ══════════════════════ */}
        <section
          className="rounded-2xl border p-5 sm:p-6"
          style={{
            backgroundColor: NAV_THEME.surface.cardBg,
            borderColor: NAV_THEME.surface.border,
            animation: "fadeInUp 0.45s ease-out 0.6s both",
          }}
        >
          <RegionalIncidentTracker />
        </section>

      </div>

      {/* ─── Keyframes ─── */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default ClimateAnalytics;
