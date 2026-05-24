import React, { useState, useEffect } from 'react';

// Simple SVG icons to replace lucide-react
const AlertTriangle = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
    <line x1="12" y1="9" x2="12" y2="13"></line>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

const CloudRain = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 13v8"></path>
    <path d="M8 13v8"></path>
    <path d="M12 15v8"></path>
    <path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"></path>
  </svg>
);

const Wind = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"></path>
    <path d="M9.6 4.6A2 2 0 1 1 11 8H2"></path>
    <path d="M12.6 19.4A2 2 0 1 0 14 16H2"></path>
  </svg>
);

const Waves = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-1 5-1 .5 0 2.5 1 5 1 2.5 0 2.5-1 5-1 .5 0 2.5 1 5 1 2.5 0 2.5-1 5-1 .5 0 2.5 1 5 1 2.5 0 2.5-1 5-1"></path>
    <path d="M2 16c.6.5 1.2 1 2.5 1 2.5 0 2.5-1 5-1 .5 0 2.5 1 5 1 2.5 0 2.5-1 5-1 .5 0 2.5 1 5 1 2.5 0 2.5-1 5-1 .5 0 2.5 1 5 1 2.5 0 2.5-1 5-1"></path>
    <path d="M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-1 5-1 .5 0 2.5 1 5 1 2.5 0 2.5-1 5-1 .5 0 2.5 1 5 1 2.5 0 2.5-1 5-1 .5 0 2.5 1 5 1 2.5 0 2.5-1 5-1"></path>
  </svg>
);

const Mountain = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m8 3 4 8 5-5 5 15H2L8 3z"></path>
  </svg>
);

const Bell = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
  </svg>
);

const DisasterRiskCards = ({ lang }) => {
  const [risks, setRisks] = useState({
    disasterRisk: { value: 78, trend: 'up', severity: 'high' },
    rainfall: { value: 45, trend: 'up', severity: 'high' },
    windSpeed: { value: 12, trend: 'stable', severity: 'medium' },
    floodRisk: { value: 82, trend: 'up', severity: 'critical' },
    landslideRisk: { value: 35, trend: 'stable', severity: 'medium' },
    activeAlerts: { value: 5, trend: 'up', severity: 'high' },
  });

  const getSeverityColor = (severity) => {
    const colors = {
      safe: { bg: 'from-emerald-500/20 to-emerald-600/20', border: 'emerald-500', text: 'emerald-400', glow: 'emerald-500/30' },
      moderate: { bg: 'from-yellow-500/20 to-orange-500/20', border: 'yellow-500', text: 'yellow-400', glow: 'yellow-500/30' },
      high: { bg: 'from-orange-500/20 to-red-500/20', border: 'orange-500', text: 'orange-400', glow: 'orange-500/30' },
      critical: { bg: 'from-red-500/20 to-red-600/20', border: 'red-500', text: 'red-400', glow: 'red-500/30' },
    };
    return colors[severity] || colors.moderate;
  };

  const getTrendIcon = (trend) => {
    if (trend === 'up') return '↑';
    if (trend === 'down') return '↓';
    return '→';
  };

  const cards = [
    {
      id: 'disasterRisk',
      icon: AlertTriangle,
      label: lang === 'rw' ? 'Ibura ry\'ibyabaye' : 'Disaster Risk',
      value: risks.disasterRisk.value,
      unit: '%',
      severity: risks.disasterRisk.severity,
      trend: risks.disasterRisk.trend,
    },
    {
      id: 'rainfall',
      icon: CloudRain,
      label: lang === 'rw' ? 'Imvura' : 'Rainfall',
      value: risks.rainfall.value,
      unit: 'mm',
      severity: risks.rainfall.severity,
      trend: risks.rainfall.trend,
    },
    {
      id: 'windSpeed',
      icon: Wind,
      label: lang === 'rw' ? 'Umuvuduko w\'umuyaga' : 'Wind Speed',
      value: risks.windSpeed.value,
      unit: 'km/h',
      severity: risks.windSpeed.severity,
      trend: risks.windSpeed.trend,
    },
    {
      id: 'floodRisk',
      icon: Waves,
      label: lang === 'rw' ? 'Ibura ry\'umwuzure' : 'Flood Risk',
      value: risks.floodRisk.value,
      unit: '%',
      severity: risks.floodRisk.severity,
      trend: risks.floodRisk.trend,
    },
    {
      id: 'landslideRisk',
      icon: Mountain,
      label: lang === 'rw' ? 'Ibura ry\'imisozi' : 'Landslide Risk',
      value: risks.landslideRisk.value,
      unit: '%',
      severity: risks.landslideRisk.severity,
      trend: risks.landslideRisk.trend,
    },
    {
      id: 'activeAlerts',
      icon: Bell,
      label: lang === 'rw' ? 'Ibura rikora' : 'Active Alerts',
      value: risks.activeAlerts.value,
      unit: '',
      severity: risks.activeAlerts.severity,
      trend: risks.activeAlerts.trend,
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
      {cards.map((card) => {
        const Icon = card.icon;
        const colors = getSeverityColor(card.severity);
        
        return (
          <div
            key={card.id}
            className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${colors.bg} border border-${colors.border}/50 backdrop-blur-xl p-4 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-${colors.glow} group`}
          >
            {/* Glow Effect */}
            <div className={`absolute inset-0 bg-gradient-to-br ${colors.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
            
            {/* Pulse Animation for Critical */}
            {card.severity === 'critical' && (
              <div className={`absolute inset-0 bg-gradient-to-br ${colors.bg} animate-pulse`}></div>
            )}
            
            <div className="relative z-10">
              {/* Icon */}
              <div className={`flex items-center justify-center w-10 h-10 rounded-xl bg-${colors.border}/20 border border-${colors.border}/30 mb-3`}>
                <Icon className={`w-5 h-5 text-${colors.text}`} />
              </div>
              
              {/* Label */}
              <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider mb-1">
                {card.label}
              </p>
              
              {/* Value */}
              <div className="flex items-baseline gap-1">
                <span className={`text-2xl font-bold text-${colors.text} animate-pulse`}>
                  {card.value}
                </span>
                <span className="text-xs text-slate-400">{card.unit}</span>
              </div>
              
              {/* Trend */}
              <div className="flex items-center gap-1 mt-1">
                <span className={`text-[10px] font-semibold ${
                  card.trend === 'up' ? 'text-red-400' : card.trend === 'down' ? 'text-emerald-400' : 'text-slate-400'
                }`}>
                  {getTrendIcon(card.trend)}
                </span>
                <span className={`text-[10px] text-slate-400`}>
                  {card.trend === 'up' ? 'Increasing' : card.trend === 'down' ? 'Decreasing' : 'Stable'}
                </span>
              </div>
            </div>
            
            {/* Severity Indicator */}
            <div className={`absolute top-2 right-2 w-2 h-2 rounded-full bg-${colors.border} ${
              card.severity === 'critical' ? 'animate-ping' : ''
            }`}></div>
          </div>
        );
      })}
    </div>
  );
};

export default DisasterRiskCards;
