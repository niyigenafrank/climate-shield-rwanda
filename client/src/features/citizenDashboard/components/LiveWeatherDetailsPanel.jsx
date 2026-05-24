import React from 'react';

// Simple SVG icons
const CloudRain = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 13v8"></path>
    <path d="M8 13v8"></path>
    <path d="M12 15v8"></path>
    <path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"></path>
  </svg>
);

const Thermometer = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"></path>
  </svg>
);

const Wind = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"></path>
    <path d="M9.6 4.6A2 2 0 1 1 11 8H2"></path>
    <path d="M12.6 19.4A2 2 0 1 0 14 16H2"></path>
  </svg>
);

const Droplets = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"></path>
  </svg>
);

const Eye = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
);

const LiveWeatherDetailsPanel = ({ lang }) => {
  const weatherDetails = [
    { label: 'Humidity', value: '82%', icon: Droplets, color: 'blue' },
    { label: 'Feels Like', value: '23°C', icon: Thermometer, color: 'orange' },
    { label: 'Wind', value: '14 km/h', icon: Wind, color: 'cyan' },
    { label: 'Visibility', value: '10 km', icon: Eye, color: 'purple' },
  ];

  const getIconColor = (color) => {
    const colors = {
      blue: 'text-blue-400',
      orange: 'text-orange-400',
      cyan: 'text-cyan-400',
      purple: 'text-purple-400',
    };
    return colors[color] || 'text-slate-400';
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-4">
      <div className="flex items-center gap-2 mb-4">
        <CloudRain className="w-5 h-5 text-blue-400" />
        <h3 className="text-sm font-semibold text-white">Live Weather Details</h3>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {weatherDetails.map((detail) => {
          const Icon = detail.icon;
          return (
            <div
              key={detail.label}
              className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-3 flex flex-col items-center justify-center gap-2"
            >
              <Icon className={`w-5 h-5 ${getIconColor(detail.color)}`} />
              <div className="text-center">
                <p className="text-lg font-bold text-white">{detail.value}</p>
                <p className="text-[10px] text-slate-400">{detail.label}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LiveWeatherDetailsPanel;
