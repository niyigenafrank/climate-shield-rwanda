import React, { useEffect, useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { useVoiceNavigation } from '../context/VoiceNavigationContext';

// Simple SVG icons
const Route = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="6" cy="12" r="3"></circle>
    <circle cx="18" cy="12" r="3"></circle>
    <path d="M9 12h6"></path>
  </svg>
);

const Map = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 18"></polygon>
    <line x1="12" y1="3" x2="12" y2="21"></line>
  </svg>
);

const ChevronRight = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
);

const AISafeRouteWidget = ({ lang }) => {
  const { safeRoute, selectedShelter, updateSafeRoute, addActivityLog } = useDashboard();
  const { speak } = useVoiceNavigation();
  
  const [routeCalculating, setRouteCalculating] = useState(false);
  const [routeDetails, setRouteDetails] = useState({
    distance: safeRoute.distance,
    eta: safeRoute.eta,
    safetyScore: safeRoute.safetyScore || 95,
    alternativeRoutes: safeRoute.alternativeRoutes || 2
  });

  // Listen for voice safe route command
  useEffect(() => {
    const handleVoiceSafeRoute = () => {
      if (selectedShelter) {
        calculateRoute(selectedShelter);
      } else {
        speak('Please select a shelter first');
      }
    };

    window.addEventListener('voice-safe-route', handleVoiceSafeRoute);
    return () => window.removeEventListener('voice-safe-route', handleVoiceSafeRoute);
  }, [selectedShelter, speak]);

  // Update route when shelter is selected
  useEffect(() => {
    if (selectedShelter) {
      calculateRoute(selectedShelter);
    }
  }, [selectedShelter]);

  const calculateRoute = (shelter) => {
    setRouteCalculating(true);
    speak(`Calculating safe route to ${shelter.name}`);

    // Simulate AI route calculation
    setTimeout(() => {
      const newDistance = `${(Math.random() * 5 + 2).toFixed(1)} km`;
      const newEta = `${Math.floor(Math.random() * 15 + 5)} min`;
      const newSafetyScore = Math.floor(Math.random() * 15 + 85);

      setRouteDetails({
        distance: newDistance,
        eta: newEta,
        safetyScore: newSafetyScore,
        alternativeRoutes: Math.floor(Math.random() * 3 + 1)
      });

      updateSafeRoute({
        distance: newDistance,
        eta: newEta,
        safetyScore: newSafetyScore,
        destination: shelter.name
      });

      addActivityLog({
        type: 'system',
        message: `AI route calculated to ${shelter.name}: ${newDistance}, ETA ${newEta}`
      });

      speak(`Route calculated. Distance ${newDistance}, estimated arrival ${newEta}. Safety score ${newSafetyScore} percent.`);
      setRouteCalculating(false);
    }, 2000);
  };

  const getSafetyColor = (score) => {
    if (score >= 90) return 'text-emerald-400';
    if (score >= 70) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getSafetyBg = (score) => {
    if (score >= 90) return 'bg-emerald-500/20 border-emerald-500/50';
    if (score >= 70) return 'bg-yellow-500/20 border-yellow-500/50';
    return 'bg-red-500/20 border-red-500/50';
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-4">
      <div className="flex items-center gap-2 mb-4">
        <Route className="w-5 h-5 text-emerald-400" />
        <h3 className="text-sm font-semibold text-white">AI Safe Route</h3>
      </div>

      {/* Destination */}
      <div className="mb-4">
        <p className="text-xs text-slate-400 mb-1">Destination</p>
        <p className="text-sm font-medium text-white">
          {selectedShelter ? selectedShelter.name : 'Select a shelter'}
        </p>
      </div>

      {/* Route Info */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-3 text-center">
          <p className="text-lg font-bold text-white">{routeDetails.distance}</p>
          <p className="text-[10px] text-slate-400">Distance</p>
        </div>
        <div className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-3 text-center">
          <p className="text-lg font-bold text-white">{routeDetails.eta}</p>
          <p className="text-[10px] text-slate-400">ETA</p>
        </div>
      </div>

      {/* Safety Score */}
      <div className={`mb-4 p-3 rounded-xl border ${getSafetyBg(routeDetails.safetyScore)}`}>
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs text-slate-300">AI Safety Score</p>
          <p className={`text-lg font-bold ${getSafetyColor(routeDetails.safetyScore)}`}>
            {routeDetails.safetyScore}%
          </p>
        </div>
        <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
          <div 
            className={`h-full rounded-full transition-all ${
              routeDetails.safetyScore >= 90 ? 'bg-emerald-500' : 
              routeDetails.safetyScore >= 70 ? 'bg-yellow-500' : 'bg-red-500'
            }`}
            style={{ width: `${routeDetails.safetyScore}%` }}
          />
        </div>
      </div>

      {/* Alternative Routes */}
      <div className="mb-4">
        <p className="text-xs text-slate-400 mb-1">
          {routeDetails.alternativeRoutes} Alternative Route{routeDetails.alternativeRoutes !== 1 ? 's' : ''} Available
        </p>
      </div>

      {/* Mini Map Thumbnail */}
      <div className="mb-4">
        <div className="bg-slate-900 border border-slate-700 rounded-xl h-20 flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-blue-500/10"></div>
          <div className="relative z-10 flex items-center gap-2">
            <Map className="w-8 h-8 text-emerald-400" />
            <span className="text-xs text-slate-400">
              {routeCalculating ? 'Calculating...' : 'Route Preview'}
            </span>
          </div>
          {/* Simulated route line */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 40">
            <path
              d="M10 30 Q 30 10 50 20 T 90 15"
              stroke="#10B981"
              strokeWidth="2"
              fill="none"
              strokeDasharray="4 2"
              className={routeCalculating ? 'animate-pulse' : ''}
            />
          </svg>
        </div>
      </div>

      {/* Action Button */}
      <button 
        onClick={() => selectedShelter && calculateRoute(selectedShelter)}
        disabled={!selectedShelter || routeCalculating}
        className="w-full bg-emerald-600/20 hover:bg-emerald-600/30 disabled:opacity-50 disabled:cursor-not-allowed text-emerald-400 border border-emerald-500/50 rounded-xl py-2.5 px-4 text-xs font-semibold transition-all flex items-center justify-center gap-2 group"
        aria-label={selectedShelter ? `View route to ${selectedShelter.name} on map` : 'Select a shelter to view route'}
      >
        {routeCalculating ? 'Calculating...' : 'View Route on Map'}
        <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );
};

export default AISafeRouteWidget;
