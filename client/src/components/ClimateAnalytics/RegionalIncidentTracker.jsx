import { REGIONAL_INCIDENTS } from "../data/climateAnalyticsMockData";

export default function RegionalIncidentTracker() {
  return (
    <div className="w-full">
      <h4 className="text-sm font-extrabold text-[#0F172A] mb-4">
        Incidents by Province
      </h4>
      <div className="space-y-4">
        {REGIONAL_INCIDENTS.map((region, i) => (
          <div
            key={region.province}
            style={{
              animation: "fadeInUp 0.35s ease-out both",
              animationDelay: `${0.1 + i * 0.07}s`,
            }}
          >
            {/* Label row */}
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-semibold text-[#374151]">
                {region.province}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#0F172A]">
                  {region.incidents}
                </span>
                <span className="text-[11px] text-[#9CA3AF] font-medium">
                  {region.percentage}%
                </span>
              </div>
            </div>

            {/* Progress bar track */}
            <div className="h-2.5 rounded-full bg-[#F1F5F9] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#10B981] transition-all duration-700 ease-out"
                style={{
                  width: `${region.percentage}%`,
                  animation: "barGrow 0.7s ease-out both",
                  animationDelay: `${0.2 + i * 0.07}s`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes barGrow {
          from { width: 0%; }
          to { width: var(--target-width, 0%); }
        }
      `}</style>
    </div>
  );
}
