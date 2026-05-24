import React from 'react';
import { useDashboard } from '../context/DashboardContext';

// Simple SVG icons
const Activity = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
  </svg>
);

const CheckCircle = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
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

const AlertTriangle = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
    <line x1="12" y1="9" x2="12" y2="13"></line>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

const Clock = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);

const SafetyActivityFeedWidget = ({ lang }) => {
  const { activityFeed } = useDashboard();

  const getIconForType = (type) => {
    switch (type) {
      case 'safe':
      case 'status':
        return CheckCircle;
      case 'weather':
        return CloudRain;
      case 'alert':
      case 'sos':
        return AlertTriangle;
      case 'system':
      case 'navigation':
        return Activity;
      default:
        return Activity;
    }
  };

  const getColorForSeverity = (severity) => {
    switch (severity) {
      case 'high':
      case 'critical':
        return 'red';
      case 'medium':
        return 'orange';
      case 'low':
      case 'info':
        return 'emerald';
      default:
        return 'blue';
    }
  };

  const formatTime = (date) => {
    const now = new Date();
    const diff = Math.floor((now - date) / 60000);
    if (diff < 1) return 'Just now';
    if (diff < 60) return `${diff}m ago`;
    if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
    return `${Math.floor(diff / 1440)}d ago`;
  };

  const getIconColor = (color) => {
    const colors = {
      emerald: 'text-emerald-400',
      blue: 'text-blue-400',
      red: 'text-red-400',
      orange: 'text-orange-400',
    };
    return colors[color] || 'text-slate-400';
  };

  const getIconBg = (color) => {
    const colors = {
      emerald: 'bg-emerald-500/20',
      blue: 'bg-blue-500/20',
      red: 'bg-red-500/20',
      orange: 'bg-orange-500/20',
    };
    return colors[color] || 'bg-slate-500/20';
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-4">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="w-5 h-5 text-emerald-400" />
        <h3 className="text-sm font-semibold text-white">Safety Activity Feed</h3>
      </div>

      {/* Activity List */}
      <div className="space-y-3 max-h-40 overflow-y-auto scrollbar-hide">
        {activityFeed.map((activity) => {
          const Icon = getIconForType(activity.icon);
          const color = getColorForSeverity(activity.severity);
          return (
            <div
              key={activity.id}
              className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-3 flex items-start gap-3 hover:border-slate-600/50 transition-all"
            >
              <div className={`w-8 h-8 rounded-lg ${getIconBg(color)} ${getIconColor(color)} flex items-center justify-center flex-shrink-0`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-white mb-1">{activity.message}</p>
                <div className="flex items-center gap-2 text-[10px] text-slate-400">
                  <Clock className="w-3 h-3" />
                  <span>{formatTime(activity.timestamp)}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SafetyActivityFeedWidget;
