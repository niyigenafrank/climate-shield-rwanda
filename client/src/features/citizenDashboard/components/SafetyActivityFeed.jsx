import React from 'react';

// Simple SVG icons to replace lucide-react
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

const MapPin = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

const SafetyActivityFeed = ({ lang }) => {
  const activities = [
    {
      id: 1,
      type: 'safe',
      message: lang === 'rw' ? 'Frank yageze mu bwiyunge' : 'Frank reached safe shelter',
      location: 'Kigali Convention Center',
      time: '2 min ago',
      icon: CheckCircle,
    },
    {
      id: 2,
      type: 'warning',
      message: lang === 'rw' ? 'Imvura nyinshi yagaragazwe mu Rubavu' : 'Heavy rainfall detected in Rubavu',
      location: 'Rubavu District',
      time: '5 min ago',
      icon: AlertTriangle,
    },
    {
      id: 3,
      type: 'danger',
      message: lang === 'rw' ? 'Umuhanda wagutse mu Nyabihu' : 'Road blocked in Nyabihu',
      location: 'Nyabihu District',
      time: '8 min ago',
      icon: AlertTriangle,
    },
    {
      id: 4,
      type: 'safe',
      message: lang === 'rw' ? 'Marie yamaze imyako' : 'Marie updated status',
      location: 'Kigali',
      time: '12 min ago',
      icon: CheckCircle,
    },
    {
      id: 5,
      type: 'info',
      message: lang === 'rw' ? 'Inzira y\'ubuvumo irasubijwe' : 'Evacuation route updated',
      location: 'Western Province',
      time: '15 min ago',
      icon: Activity,
    },
  ];

  const getActivityColor = (type) => {
    if (type === 'safe') return 'emerald';
    if (type === 'warning') return 'yellow';
    if (type === 'danger') return 'red';
    return 'blue';
  };

  return (
    <div className="bg-gradient-to-br from-slate-900/95 to-slate-950/95 backdrop-blur-xl border border-slate-800/50 rounded-2xl p-5 shadow-2xl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="relative">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500/20 to-red-500/20 flex items-center justify-center border border-orange-500/30 shadow-lg shadow-orange-500/20">
            <Activity className="w-6 h-6 text-orange-400" />
          </div>
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-orange-500 rounded-full border-2 border-slate-900 animate-pulse shadow-lg shadow-orange-500/50"></div>
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">
            {lang === 'rw' ? 'Imikino y\'ubuziranenge' : 'Safety Activity Feed'}
          </h3>
          <p className="text-xs text-slate-400">
            {lang === 'rw' ? 'Imikino iraguruka' : 'Real-time updates'}
          </p>
        </div>
      </div>

      {/* Activity Timeline */}
      <div className="space-y-3">
        {activities.map((activity, index) => {
          const Icon = activity.icon;
          const color = getActivityColor(activity.type);
          
          return (
            <div
              key={activity.id}
              className="flex gap-3 p-3 rounded-xl bg-slate-800/30 border border-slate-700/50 hover:border-${color}-500/50 transition-all hover:scale-105 group"
            >
              <div className="relative">
                <div className={`w-8 h-8 rounded-lg bg-${color}-500/20 flex items-center justify-center border border-${color}-500/30`}>
                  <Icon className={`w-4 h-4 text-${color}-400`} />
                </div>
                {index < activities.length - 1 && (
                  <div className={`absolute top-8 left-1/2 -translate-x-1/2 w-0.5 h-full bg-${color}-500/30`}></div>
                )}
              </div>
              
              <div className="flex-1">
                <p className="text-sm font-semibold text-white mb-1">{activity.message}</p>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <MapPin className="w-3 h-3" />
                  <span>{activity.location}</span>
                  <span>•</span>
                  <Clock className="w-3 h-3" />
                  <span>{activity.time}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* View All Button */}
      <button className="w-full mt-4 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50 hover:border-orange-500/50 text-slate-400 hover:text-orange-400 text-sm font-semibold transition-all">
        <Activity className="w-4 h-4" />
        {lang === 'rw' ? 'Reba imikino yose' : 'View All Activity'}
      </button>
    </div>
  );
};

export default SafetyActivityFeed;
