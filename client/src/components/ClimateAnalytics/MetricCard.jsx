import { getBadgeIcon } from "./kpiIcons";

const MetricCard = ({ label, value, trend, trendUp, badgeIcon, badgeColor, index = 0 }) => {
  const badgeSvg = getBadgeIcon(badgeIcon);
  const trendColor = trendUp ? "text-emerald-600" : "text-red-500";

  return (
    <div
      className="relative overflow-hidden rounded-2xl bg-white border border-[#E8EDF2] shadow-[0_1px_3px_rgba(15,23,42,0.06),0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_8px_24px_rgba(15,23,42,0.08)] transition-all duration-300 group"
      style={{ animation: "fadeInUp 0.45s ease-out both", animationDelay: `${0.06 + index * 0.06}s` }}
    >
      <div className="p-5">
        {/* Row: badge → numeric value */}
        <div className="flex items-end justify-between mb-2">
          <div className="flex items-baseline gap-2">
            <span className={`inline-flex items-center justify-center w-7 h-7 rounded-lg ${badgeColor} text-white shrink-0`}>
              {badgeSvg}
            </span>
            <span className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] leading-none">{value}</span>
          </div>
          <span className={`text-[11px] font-semibold leading-tight shrink-0 ${trendColor}`}>
            {trend}
          </span>
        </div>
        <p className="text-xs sm:text-sm text-[#6B7280] font-medium">{label}</p>
      </div>
    </div>
  );
};

export default MetricCard;
