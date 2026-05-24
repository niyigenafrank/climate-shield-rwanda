import React from 'react';

// Simple SVG icons to replace lucide-react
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
    <path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.35"></path>
  </svg>
);

const Eye = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10-7-10-7-10-7Z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
);

const Gauge = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 14 4-4"></path>
    <path d="M3.34 19a10 10 0 1 1 17.32 0"></path>
  </svg>
);

const LiveWeatherPanel = ({ lang }) => {
  const weather = {
    temperature: 22,
    feelsLike: 24,
    humidity: 85,
    windSpeed: 12,
    visibility: 5,
    pressure: 1013,
  };

  const weatherItems = [
    { icon: Thermometer, label: lang === 'rw' ? 'Ubushyuhe' : 'Temperature', value: `${weather.temperature}°C`, color: 'orange' },
    { icon: Gauge, label: lang === 'rw' ? 'Bwibwo' : 'Feels Like', value: `${weather.feelsLike}°C`, color: 'red' },
    { icon: Droplets, label: lang === 'rw' ? 'Ishusho' : 'Humidity', value: `${weather.humidity}%`, color: 'blue' },
    { icon: Wind, label: lang === 'rw' ? 'Umuvuduko w\'umuyaga' : 'Wind Speed', value: `${weather.windSpeed} km/h`, color: 'cyan' },
    { icon: Eye, label: lang === 'rw' ? 'Kureba' : 'Visibility', value: `${weather.visibility} km`, color: 'purple' },
  ];

  return (
    <div className="bg-gradient-to-br from-slate-900/95 to-slate-950/95 backdrop-blur-xl border border-slate-800/50 rounded-2xl p-5 shadow-2xl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="relative">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center border border-blue-500/30 shadow-lg shadow-blue-500/20">
            <CloudRain className="w-6 h-6 text-blue-400 animate-pulse" />
          </div>
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full border-2 border-slate-900 animate-pulse shadow-lg shadow-blue-500/50"></div>
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">
            {lang === 'rw' ? 'Imvura vuba' : 'Live Weather'}
          </h3>
          <p className="text-xs text-slate-400">
            {lang === 'rw' ? 'Imvura iraguruka' : 'Heavy rainfall detected'}
          </p>
        </div>
      </div>

      {/* Weather Grid */}
      <div className="grid grid-cols-2 gap-3">
        {weatherItems.map((item, index) => {
          const Icon = item.icon;
          
          return (
            <div
              key={index}
              className="p-3 rounded-xl bg-slate-800/30 border border-slate-700/50 hover:border-${item.color}-500/50 transition-all hover:scale-105 group"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-8 h-8 rounded-lg bg-${item.color}-500/20 flex items-center justify-center`}>
                  <Icon className={`w-4 h-4 text-${item.color}-400`} />
                </div>
                <span className="text-xs text-slate-400">{item.label}</span>
              </div>
              <p className="text-lg font-bold text-white">{item.value}</p>
            </div>
          );
        })}
      </div>

      {/* Weather Alert */}
      <div className="mt-4 p-3 rounded-xl bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30">
        <div className="flex items-start gap-2">
          <CloudRain className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-white mb-1">
              {lang === 'rw' ? 'Iburira ry\'imvura' : 'Rain Alert'}
            </p>
            <p className="text-xs text-slate-400">
              {lang === 'rw' 
                ? 'Imvura iraguka kugeza 45mm mu masaha ari imbere. Kwerekeza mu bice by\'ubutaka buhebuje.'
                : 'Heavy rainfall expected up to 45mm in the next 3 hours. Move to higher ground.'
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveWeatherPanel;
