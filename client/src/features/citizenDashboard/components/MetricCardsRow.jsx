import React from 'react';
import { useDashboard } from '../context/DashboardContext';

// Simple SVG icons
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
    <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-1 5-1 .5 0 2.5 1 5 1 2.5 0 2.5-1 5-1 .5 0 2.5 1 5 1 2.5 0 2.5-1 5-1"></path>
    <path d="M2 16c.6.5 1.2 1 2.5 1 2.5 0 2.5-1 5-1 .5 0 2.5 1 5 1 2.5 0 2.5-1 5-1 .5 0 2.5 1 5 1 2.5 0 2.5-1 5-1"></path>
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

const TrendingUp = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
    <polyline points="17 6 23 6 23 12"></polyline>
  </svg>
);

const MetricCardsRow = ({ lang }) => {
  const { metrics } = useDashboard();
  
  const cards = [
    {
      id: 'disasterRisk',
      title: 'Disaster Risk',
      value: metrics.disasterRisk.value > 85 ? 'HIGH' : metrics.disasterRisk.value > 70 ? 'MODERATE' : 'LOW',
      subtitle: 'Western Province',
      icon: AlertTriangle,
      color: metrics.disasterRisk.value > 85 ? 'red' : metrics.disasterRisk.value > 70 ? 'orange' : 'blue',
      trend: metrics.disasterRisk.trend,
      showSparkline: true,
    },
    {
      id: 'rainfall',
      title: 'Rainfall',
      value: `${metrics.rainfall.value} mm`,
      subtitle: 'Last 6 Hours',
      icon: CloudRain,
      color: 'blue',
      trend: 'up',
    },
    {
      id: 'windSpeed',
      title: 'Wind Speed',
      value: `${metrics.windSpeed.value} km/h`,
      subtitle: metrics.windSpeed.value > 50 ? 'Strong' : 'Moderate',
      icon: Wind,
      color: metrics.windSpeed.value > 50 ? 'red' : 'cyan',
      trend: 'stable',
    },
    {
      id: 'floodRisk',
      title: 'Flood Risk',
      value: metrics.rainfall.value > 150 ? 'HIGH' : 'MODERATE',
      subtitle: '12 Districts',
      icon: Waves,
      color: metrics.rainfall.value > 150 ? 'red' : 'orange',
      trend: 'up',
    },
    {
      id: 'landslideRisk',
      title: 'Landslide Risk',
      value: metrics.windSpeed.value > 45 ? 'HIGH' : 'MODERATE',
      subtitle: '5 Districts',
      icon: Mountain,
      color: metrics.windSpeed.value > 45 ? 'red' : 'orange',
      trend: 'stable',
    },
    {
      id: 'activeAlerts',
      title: 'Active Alerts',
      value: String(metrics.activeAlerts.value).padStart(2, '0'),
      subtitle: 'View All',
      icon: Bell,
      color: 'red',
      trend: 'up',
    },
  ];

  const getColorClasses = (color) => {
    const colors = {
      red: {
        bg: 'bg-red-500/10',
        border: 'border-red-500/30',
        text: 'text-red-400',
        icon: 'text-red-400',
      },
      blue: {
        bg: 'bg-blue-500/10',
        border: 'border-blue-500/30',
        text: 'text-blue-400',
        icon: 'text-blue-400',
      },
      cyan: {
        bg: 'bg-cyan-500/10',
        border: 'border-cyan-500/30',
        text: 'text-cyan-400',
        icon: 'text-cyan-400',
      },
      orange: {
        bg: 'bg-orange-500/10',
        border: 'border-orange-500/30',
        text: 'text-orange-400',
        icon: 'text-orange-400',
      },
    };
    return colors[color] || colors.blue;
  };

  const generateSparklinePath = (data) => {
    const width = 60;
    const height = 20;
    const padding = 2;
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    
    const points = data.map((value, index) => {
      const x = padding + (index / (data.length - 1)) * (width - padding * 2);
      const y = height - padding - ((value - min) / range) * (height - padding * 2);
      return `${x},${y}`;
    }).join(' ');
    
    return points;
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
      {cards.map((card) => {
        const Icon = card.icon;
        const colors = getColorClasses(card.color);
        
        return (
          <div
            key={card.id}
            className={`bg-slate-800/50 backdrop-blur-sm border ${colors.border} rounded-xl p-4 hover:bg-slate-800/70 transition-all group`}
          >
            <div className="flex items-start justify-between mb-2">
              <Icon className={`w-5 h-5 ${colors.icon}`} />
              {card.trend === 'up' && (
                <TrendingUp className="w-4 h-4 text-red-400" />
              )}
            </div>
            <p className={`text-lg font-bold ${colors.text} mb-1`}>{card.value}</p>
            <p className="text-xs text-slate-400 mb-1">{card.title}</p>
            <p className="text-[10px] text-slate-500">{card.subtitle}</p>
            {card.showSparkline && (
              <svg className="w-full h-5 mt-2" viewBox="0 0 60 20">
                <polyline
                  points={generateSparklinePath(card.trend)}
                  fill="none"
                  stroke={card.color === 'red' ? '#EF4444' : card.color === 'orange' ? '#F97316' : '#3B82F6'}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default MetricCardsRow;
