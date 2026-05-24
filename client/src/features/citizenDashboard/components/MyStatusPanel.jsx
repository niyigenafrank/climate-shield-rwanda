import React, { useState } from 'react';

// Simple SVG icons to replace lucide-react
const Shield = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
  </svg>
);

const CheckCircle = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

const AlertTriangle = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
    <line x1="12" y1="9" x2="12" y2="13"></line>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

const UserMinus = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="8.5" cy="7" r="4"></circle>
    <line x1="20" y1="8" x2="14" y2="8"></line>
  </svg>
);

const HelpCircle = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

const RefreshCw = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 4 23 10 17 10"></polyline>
    <polyline points="1 20 1 14 7 14"></polyline>
    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
  </svg>
);

const MyStatusPanel = ({ lang }) => {
  const [currentStatus, setCurrentStatus] = useState('safe');

  const statuses = [
    { id: 'safe', icon: CheckCircle, label: lang === 'rw' ? 'Nziza' : 'Safe', color: 'emerald' },
    { id: 'needHelp', icon: HelpCircle, label: lang === 'rw' ? 'Mbifuzeko' : 'Need Help', color: 'yellow' },
    { id: 'injured', icon: AlertTriangle, label: lang === 'rw' ? 'Abarwaye' : 'Injured', color: 'orange' },
    { id: 'missing', icon: UserMinus, label: lang === 'rw' ? 'Abatavutse' : 'Missing', color: 'red' },
    { id: 'shelter', icon: Shield, label: lang === 'rw' ? 'Mu Bwiyunge' : 'In Shelter', color: 'blue' },
  ];

  const getStatusColor = (status) => {
    const colors = {
      safe: 'emerald',
      needHelp: 'yellow',
      injured: 'orange',
      missing: 'red',
      shelter: 'blue',
    };
    return colors[status] || 'slate';
  };

  const currentStatusColor = getStatusColor(currentStatus);

  return (
    <div className="bg-gradient-to-br from-slate-900/95 to-slate-950/95 backdrop-blur-xl border border-slate-800/50 rounded-2xl p-5 shadow-2xl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="relative">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-${currentStatusColor}-500/20 to-${currentStatusColor}-600/20 flex items-center justify-center border border-${currentStatusColor}-500/30 shadow-lg shadow-${currentStatusColor}-500/20">
            <Shield className="w-6 h-6 text-${currentStatusColor}-400" />
          </div>
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-${currentStatusColor}-500 rounded-full border-2 border-slate-900 animate-pulse shadow-lg shadow-${currentStatusColor}-500/50"></div>
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">
            {lang === 'rw' ? 'Imyako yanjye' : 'My Status'}
          </h3>
          <p className="text-xs text-slate-400">
            {lang === 'rw' ? 'Kuvugurura imyako' : 'Update your safety status'}
          </p>
        </div>
      </div>

      {/* Current Status Display */}
      <div className="mb-5 p-4 rounded-xl bg-gradient-to-r from-${currentStatusColor}-500/20 to-${currentStatusColor}-600/20 border border-${currentStatusColor}-500/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-${currentStatusColor}-500/30 flex items-center justify-center">
            {React.createElement(statuses.find(s => s.id === currentStatus)?.icon || CheckCircle, {
              className: `w-5 h-5 text-${currentStatusColor}-400`
            })}
          </div>
          <div>
            <p className="text-sm font-semibold text-white">
              {lang === 'rw' ? 'Imyako yanjye:' : 'Current Status:'}
            </p>
            <p className={`text-lg font-bold text-${currentStatusColor}-400`}>
              {statuses.find(s => s.id === currentStatus)?.label || 'Safe'}
            </p>
          </div>
        </div>
      </div>

      {/* Status Options */}
      <div className="space-y-2">
        <p className="text-xs font-semibold text-slate-400 mb-2">
          {lang === 'rw' ? 'Hindura imyako:' : 'Change Status:'}
        </p>
        {statuses.map((status) => {
          const Icon = status.icon;
          const isActive = currentStatus === status.id;
          
          return (
            <button
              key={status.id}
              onClick={() => setCurrentStatus(status.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive
                  ? `bg-${status.color}-500/20 border-${status.color}-500/50 text-${status.color}-400`
                  : 'bg-slate-800/30 border-slate-700/50 text-slate-400 hover:border-slate-600/50'
              } border`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm font-semibold">{status.label}</span>
              {isActive && (
                <div className="ml-auto">
                  <div className={`w-2 h-2 rounded-full bg-${status.color}-500 animate-pulse`}></div>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Sync Button */}
      <button className="w-full mt-4 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50 hover:border-emerald-500/50 text-slate-400 hover:text-emerald-400 text-sm font-semibold transition-all">
        <RefreshCw className="w-4 h-4" />
        {lang === 'rw' ? 'Kuvugurura vuba' : 'Sync Now'}
      </button>
    </div>
  );
};

export default MyStatusPanel;
