import React, { useState, useEffect } from 'react';

// Simple SVG icons
const MapPin = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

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

const Bell = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
  </svg>
);

const X = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const DashboardHeader = ({ lang, setLang, isSidebarCollapsed }) => {
  const [hasAlert, setHasAlert] = useState(true);
  const [notificationCount, setNotificationCount] = useState(5);

  return (
    <div className={`bg-slate-900/95 backdrop-blur-xl border-b border-slate-800 transition-all duration-300 ${isSidebarCollapsed ? 'ml-20' : 'ml-72'}`}>
      {/* Alert Banner */}
      {hasAlert && (
        <div className="bg-gradient-to-r from-red-600/95 via-red-600/90 to-red-600/95 backdrop-blur-sm border-b border-red-500/50 animate-pulse">
          <div className="max-w-full px-4 py-2.5 flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-white flex-shrink-0" />
            <p className="text-sm font-semibold text-white flex-1">
              HEAVY RAINFALL ALERT — High flood risk in Western Province. Stay alert and avoid flooded areas.
            </p>
            <button 
              onClick={() => setHasAlert(false)}
              className="text-white/80 hover:text-white transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Main Header Strip */}
      <div className="px-4 py-3 flex items-center justify-between gap-4">
        {/* Left - Location */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-emerald-500/50 transition-all flex-shrink-0">
          <MapPin className="w-4 h-4 text-emerald-400" />
          <div>
            <p className="text-xs text-slate-400">Location</p>
            <p className="text-sm font-semibold text-white">Kigali, Rwanda</p>
          </div>
        </div>

        {/* Center - Weather Overview */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-blue-500/50 transition-all flex-shrink-0">
          <CloudRain className="w-4 h-4 text-blue-400" />
          <div>
            <p className="text-xs text-slate-400">Weather</p>
            <p className="text-sm font-semibold text-white">24°C Light Rain</p>
          </div>
        </div>

        {/* Right - Notifications & Language */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {/* Language Selector */}
          <div className="relative">
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              className="appearance-none bg-slate-800/50 border border-slate-700/50 rounded-xl px-3 py-2 pr-8 text-sm text-white hover:border-emerald-500/50 transition-all cursor-pointer"
            >
              <option value="en">English</option>
              <option value="rw">Kinyarwanda</option>
              <option value="fr">Français</option>
            </select>
            <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-xs">
              ▼
            </div>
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
  );
};

export default DashboardHeader;
