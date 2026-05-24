import React from 'react';
import { useAdminDashboard } from '../context/AdminDashboardContext';

// Simple SVG icons
const Plus = ({ className }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const Minus = ({ className }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const Layers = ({ className }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
    <polyline points="2 17 12 22 22 17"></polyline>
    <polyline points="2 12 12 17 22 12"></polyline>
  </svg>
);

const Navigation = ({ className }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
  </svg>
);

const Maximize = ({ className }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
  </svg>
);

const AdminMapPanel = () => {
  const { setSelectedAlert } = useAdminDashboard();

  const legendItems = [
    { label: 'No Risk', color: 'bg-emerald-500' },
    { label: 'Low Risk', color: 'bg-emerald-400' },
    { label: 'Moderate', color: 'bg-yellow-500' },
    { label: 'High Risk', color: 'bg-orange-500' },
    { label: 'Extreme', color: 'bg-red-500' },
    { label: 'Flood Zone', color: 'bg-blue-500 border-2 border-blue-300' },
    { label: 'Landslide Zone', color: 'bg-amber-700' },
    { label: 'Shelter', color: 'bg-emerald-500' }
  ];

  return (
    <div className="bg-[#0c1424] border border-slate-800 rounded-xl overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-white">REAL-TIME SATELLITE MAP</h2>
        <button className="text-xs text-emerald-400 hover:text-emerald-300 font-medium">
          View Fullscreen
        </button>
      </div>

      {/* Map Container */}
      <div className="relative h-[400px] bg-slate-900">
        {/* Simulated Map Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900">
          {/* Grid Lines */}
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(rgba(71, 85, 105, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(71, 85, 105, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}></div>
          
          {/* Simulated Risk Zones */}
          <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full bg-red-500/20 blur-3xl"></div>
          <div className="absolute top-1/2 right-1/4 w-40 h-40 rounded-full bg-orange-500/20 blur-3xl"></div>
          <div className="absolute bottom-1/4 left-1/3 w-24 h-24 rounded-full bg-yellow-500/20 blur-3xl"></div>
          
          {/* District Markers */}
          <div className="absolute top-1/3 left-1/3 w-3 h-3 rounded-full bg-red-500 animate-pulse cursor-pointer" title="Rubavu - High Risk"></div>
          <div className="absolute top-1/2 right-1/3 w-3 h-3 rounded-full bg-orange-500 animate-pulse cursor-pointer" title="Rusizi - Moderate Risk"></div>
          <div className="absolute bottom-1/3 left-1/2 w-3 h-3 rounded-full bg-yellow-500 animate-pulse cursor-pointer" title="Nyabihu - Moderate Risk"></div>
          
          {/* Shelter Markers */}
          <div className="absolute top-2/3 left-1/4 w-4 h-4 rounded-full bg-emerald-500 border-2 border-emerald-300 cursor-pointer" title="Emergency Shelter"></div>
          <div className="absolute top-1/4 right-1/4 w-4 h-4 rounded-full bg-emerald-500 border-2 border-emerald-300 cursor-pointer" title="Emergency Shelter"></div>
        </div>

        {/* Map Controls */}
        <div className="absolute left-4 top-4 flex flex-col gap-2">
          <button className="w-10 h-10 rounded-lg bg-slate-900/95 border border-slate-700/50 hover:border-emerald-500/50 flex items-center justify-center text-white transition-all hover:shadow-lg hover:shadow-emerald-500/20">
            <Plus className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 rounded-lg bg-slate-900/95 border border-slate-700/50 hover:border-emerald-500/50 flex items-center justify-center text-white transition-all hover:shadow-lg hover:shadow-emerald-500/20">
            <Minus className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 rounded-lg bg-slate-900/95 border border-slate-700/50 hover:border-emerald-500/50 flex items-center justify-center text-white transition-all hover:shadow-lg hover:shadow-emerald-500/20">
            <Layers className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 rounded-lg bg-slate-900/95 border border-slate-700/50 hover:border-emerald-500/50 flex items-center justify-center text-white transition-all hover:shadow-lg hover:shadow-emerald-500/20">
            <Navigation className="w-5 h-5" />
          </button>
        </div>

        {/* Legend Bar */}
        <div className="absolute bottom-4 left-4 right-4 bg-slate-900/95 backdrop-blur-sm border border-slate-700/50 rounded-lg p-3">
          <div className="flex items-center gap-4 overflow-x-auto">
            {legendItems.map((item, index) => (
              <div key={index} className="flex items-center gap-2 flex-shrink-0">
                <div className={`w-3 h-3 rounded ${item.color}`}></div>
                <span className="text-xs text-slate-300">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminMapPanel;
