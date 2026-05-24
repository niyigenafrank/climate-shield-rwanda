import React, { useState, useEffect } from 'react';

// Simple SVG icons to replace lucide-react
const MapPin = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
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

const Bell = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
  </svg>
);

const Globe = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
    <path d="M2 12h20"></path>
  </svg>
);

const AlertTriangle = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
    <line x1="12" y1="9" x2="12" y2="13"></line>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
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

const CitizenHeader = ({ lang, setLang }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [hasAlert, setHasAlert] = useState(true);
  const [notificationCount, setNotificationCount] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const languages = [
    { code: 'en', label: 'English', flag: '🇬🇧' },
    { code: 'rw', label: 'Kinyarwanda', flag: '🇷🇼' },
    { code: 'fr', label: 'Français', flag: '🇫🇷' },
  ];

  return (
    <div className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-b from-slate-900/95 via-slate-900/90 to-transparent backdrop-blur-xl border-b border-slate-800/50">
      {/* Emergency Alert Banner */}
      {hasAlert && (
        <div className="bg-gradient-to-r from-red-600/90 via-orange-600/90 to-red-600/90 backdrop-blur-sm border-b border-red-500/50 animate-pulse">
          <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-white animate-pulse" />
            <p className="text-sm font-semibold text-white flex-1">
              {lang === 'rw' 
                ? 'Iburira: Imvura nyinshi yagaragazwe mu Ntara I burengukiranwa z\'umwuzure mu Karere ka Rubavu. Igihe kireba kandi ugaruke mu bice by\'umwuzure.'
                : 'HEAVY RAINFALL ALERT — High flood risk in Western Province. Stay alert and avoid flooded areas.'
              }
            </p>
            <button 
              onClick={() => setHasAlert(false)}
              className="text-white/80 hover:text-white transition-colors"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Left Section - Location & Weather */}
          <div className="flex items-center gap-6">
            {/* Location */}
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-emerald-500/50 transition-all">
              <MapPin className="w-4 h-4 text-emerald-400" />
              <div>
                <p className="text-xs text-slate-400">Location</p>
                <p className="text-sm font-semibold text-white">Kigali, Rwanda</p>
              </div>
            </div>

            {/* Weather */}
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-blue-500/50 transition-all">
              <CloudRain className="w-4 h-4 text-blue-400" />
              <div>
                <p className="text-xs text-slate-400">Weather</p>
                <p className="text-sm font-semibold text-white">Heavy Rain</p>
              </div>
            </div>

            {/* Temperature */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-orange-500/50 transition-all">
              <Thermometer className="w-4 h-4 text-orange-400" />
              <div>
                <p className="text-xs text-slate-400">Temp</p>
                <p className="text-sm font-semibold text-white">22°C</p>
              </div>
            </div>

            {/* Wind */}
            <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-cyan-500/50 transition-all">
              <Wind className="w-4 h-4 text-cyan-400" />
              <div>
                <p className="text-xs text-slate-400">Wind</p>
                <p className="text-sm font-semibold text-white">12 km/h</p>
              </div>
            </div>

            {/* Humidity */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-purple-500/50 transition-all">
              <Droplets className="w-4 h-4 text-purple-400" />
              <div>
                <p className="text-xs text-slate-400">Humidity</p>
                <p className="text-sm font-semibold text-white">85%</p>
              </div>
            </div>
          </div>

          {/* Center Section - Time */}
          <div className="hidden md:flex flex-col items-center">
            <p className="text-2xl font-bold text-white tracking-wider">
              {currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
            </p>
            <p className="text-xs text-slate-400">
              {currentTime.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
            </p>
          </div>

          {/* Right Section - Notifications & Language */}
          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <div className="relative">
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="appearance-none bg-slate-800/50 border border-slate-700/50 rounded-xl px-3 py-2 pr-8 text-sm text-white hover:border-emerald-500/50 transition-all cursor-pointer"
              >
                {languages.map((language) => (
                  <option key={language.code} value={language.code}>
                    {language.flag} {language.label}
                  </option>
                ))}
              </select>
              <Globe className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>

            {/* Notifications */}
            <button className="relative p-2 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-emerald-500/50 transition-all group">
              <Bell className="w-5 h-5 text-slate-400 group-hover:text-emerald-400 transition-colors" />
              {notificationCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center shadow-lg shadow-red-500/50 animate-pulse">
                  {notificationCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CitizenHeader;
