import React from 'react';

// Simple SVG icons to replace lucide-react
const Route = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="6" cy="12" r="3"></circle>
    <circle cx="18" cy="12" r="3"></circle>
    <path d="M9 12h6"></path>
  </svg>
);

const Navigation = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
  </svg>
);

const Clock = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);

const MapPin = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

const Shield = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
  </svg>
);

const AlertTriangle = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
    <line x1="12" y1="9" x2="12" y2="13"></line>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

const AISafeRoutePanel = ({ lang }) => {
  const route = {
    destination: 'Kigali Convention Center',
    distance: '3.2 km',
    estimatedTime: '12 min',
    floodAvoidance: 'Yes',
    landslideAvoidance: 'Yes',
    safetyScore: 92,
  };

  return (
    <div className="bg-gradient-to-br from-slate-900/95 to-slate-950/95 backdrop-blur-xl border border-slate-800/50 rounded-2xl p-5 shadow-2xl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="relative">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center border border-cyan-500/30 shadow-lg shadow-cyan-500/20">
            <Route className="w-6 h-6 text-cyan-400" />
          </div>
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-500 rounded-full border-2 border-slate-900 animate-pulse shadow-lg shadow-cyan-500/50"></div>
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">
            {lang === 'rw' ? 'Inzira y\'ubuziranenge ya AI' : 'AI Safe Route'}
          </h3>
          <p className="text-xs text-slate-400">
            {lang === 'rw' ? 'Inzira y\'ubuvamo iramutse' : 'Real-time evacuation route'}
          </p>
        </div>
      </div>

      {/* Route Info */}
      <div className="space-y-3 mb-4">
        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/30 border border-slate-700/50">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-emerald-400" />
            <span className="text-xs text-slate-400">
              {lang === 'rw' ? 'Ahantu h\'ujuju:' : 'Destination:'}
            </span>
          </div>
          <span className="text-sm font-semibold text-white">{route.destination}</span>
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/30 border border-slate-700/50">
          <div className="flex items-center gap-2">
            <Navigation className="w-4 h-4 text-blue-400" />
            <span className="text-xs text-slate-400">
              {lang === 'rw' ? 'Uburebure:' : 'Distance:'}
            </span>
          </div>
          <span className="text-sm font-semibold text-white">{route.distance}</span>
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/30 border border-slate-700/50">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-purple-400" />
            <span className="text-xs text-slate-400">
              {lang === 'rw' ? 'Igihe cy\'igihe gato:' : 'Est. Time:'}
            </span>
          </div>
          <span className="text-sm font-semibold text-white">{route.estimatedTime}</span>
        </div>
      </div>

      {/* Safety Features */}
      <div className="space-y-2 mb-4">
        <p className="text-xs font-semibold text-slate-400 mb-2">
          {lang === 'rw' ? 'Ibikorwa by\'ubuziranenge:' : 'Safety Features:'}
        </p>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Shield className="w-3 h-3 text-emerald-400" />
          <span>
            {lang === 'rw' ? 'Kureka imvura' : 'Flood Avoidance:'} {route.floodAvoidance}
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <AlertTriangle className="w-3 h-3 text-emerald-400" />
          <span>
            {lang === 'rw' ? 'Kureka imisozi' : 'Landslide Avoidance:'} {route.landslideAvoidance}
          </span>
        </div>
      </div>

      {/* Safety Score */}
      <div className="mb-4 p-3 rounded-xl bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-white">
            {lang === 'rw' ? 'Ingano y\'ubuziranenge:' : 'Safety Score:'}
          </span>
          <span className="text-lg font-bold text-emerald-400">{route.safetyScore}%</span>
        </div>
        <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all"
            style={{ width: `${route.safetyScore}%` }}
          />
        </div>
      </div>

      {/* Start Navigation Button */}
      <button className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 hover:from-cyan-500/30 hover:to-blue-500/30 border border-cyan-500/30 text-cyan-400 text-sm font-semibold transition-all hover:shadow-lg hover:shadow-cyan-500/20">
        <Navigation className="w-4 h-4" />
        {lang === 'rw' ? 'Tangira inzira' : 'Start Navigation'}
      </button>
    </div>
  );
};

export default AISafeRoutePanel;
