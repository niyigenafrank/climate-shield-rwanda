import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';

// Simple SVG icons
const Shield = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
  </svg>
);

const RefreshCw = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 4 23 10 17 10"></polyline>
    <polyline points="1 20 1 14 7 14"></polyline>
    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
  </svg>
);

const MyStatusWidget = ({ lang }) => {
  const { userStatus, statusLastUpdate, statusDropdownOpen, setStatusDropdownOpen, handleStatusUpdate } = useDashboard();
  const [localDropdownOpen, setLocalDropdownOpen] = useState(false);

  const statuses = [
    { id: 'SAFE', label: 'SAFE', color: 'emerald' },
    { id: 'Need Help', label: 'NEED HELP', color: 'yellow' },
    { id: 'Injured', label: 'INJURED', color: 'orange' },
    { id: 'Emergency', label: 'EMERGENCY', color: 'red' },
  ];

  const formatTimeAgo = (date) => {
    const now = new Date();
    const diff = Math.floor((now - date) / 60000);
    if (diff < 1) return 'Just now';
    if (diff < 60) return `${diff} min ago`;
    return `${Math.floor(diff / 60)} hours ago`;
  };

  const getStatusColor = (color) => {
    const colors = {
      emerald: 'bg-emerald-500',
      yellow: 'bg-yellow-500',
      orange: 'bg-orange-500',
      red: 'bg-red-500',
    };
    return colors[color] || colors.emerald;
  };

  const getStatusBorder = (color) => {
    const colors = {
      emerald: 'border-emerald-500/50',
      yellow: 'border-yellow-500/50',
      orange: 'border-orange-500/50',
      red: 'border-red-500/50',
    };
    return colors[color] || colors.emerald;
  };

  const currentStatusObj = statuses.find(s => s.id === userStatus) || statuses[0];

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-4">
      <div className="flex items-center gap-2 mb-4">
        <Shield className="w-5 h-5 text-emerald-400" />
        <h3 className="text-sm font-semibold text-white">My Status</h3>
      </div>

      {/* Status Badge */}
      <div className="flex items-center justify-center mb-4 relative">
        <div 
          onClick={() => setLocalDropdownOpen(!localDropdownOpen)}
          className={`w-24 h-24 rounded-full ${getStatusColor(currentStatusObj.color)} ${getStatusBorder(currentStatusObj.color)} border-4 flex items-center justify-center shadow-lg shadow-${currentStatusObj.color}-500/30 cursor-pointer hover:scale-105 transition-transform`}
        >
          <span className="text-xl font-bold text-white">{currentStatusObj.label}</span>
        </div>

        {/* Status Dropdown */}
        {localDropdownOpen && (
          <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl z-50 w-48">
            {statuses.map((status) => (
              <button
                key={status.id}
                onClick={() => {
                  handleStatusUpdate(status.id);
                  setLocalDropdownOpen(false);
                }}
                className={`w-full px-4 py-2 text-left text-sm font-medium transition-all ${
                  userStatus === status.id
                    ? 'bg-emerald-600/20 text-emerald-400'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                {status.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Last Update */}
      <div className="text-center mb-4">
        <p className="text-xs text-slate-400">Last update: {formatTimeAgo(statusLastUpdate)}</p>
      </div>

      {/* Update Button */}
      <button 
        onClick={() => setLocalDropdownOpen(!localDropdownOpen)}
        className="w-full bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/50 rounded-xl py-2.5 px-4 text-xs font-semibold transition-all flex items-center justify-center gap-2 group"
      >
        <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform" />
        Update My Status
      </button>
    </div>
  );
};

export default MyStatusWidget;
