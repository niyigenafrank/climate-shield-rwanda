import React from 'react';

// Simple SVG icons to replace lucide-react
const Users = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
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

const CheckCircle = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

const Clock = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);

const FamilySafetyNetworkPanel = ({ lang }) => {
  const familyMembers = [
    {
      id: 1,
      name: 'Marie',
      status: 'safe',
      location: 'Kigali',
      lastSeen: '2 min ago',
      avatar: '👩',
    },
    {
      id: 2,
      name: 'Jean',
      status: 'safe',
      location: 'Rubavu',
      lastSeen: '5 min ago',
      avatar: '👨',
    },
    {
      id: 3,
      name: 'Claude',
      status: 'warning',
      location: 'Unknown',
      lastSeen: '1 hour ago',
      avatar: '👦',
    },
    {
      id: 4,
      name: 'Annette',
      status: 'safe',
      location: 'Kigali',
      lastSeen: '10 min ago',
      avatar: '👩',
    },
  ];

  const getStatusColor = (status) => {
    if (status === 'safe') return 'emerald';
    if (status === 'warning') return 'yellow';
    if (status === 'danger') return 'red';
    return 'slate';
  };

  const getStatusIcon = (status) => {
    if (status === 'safe') return CheckCircle;
    if (status === 'warning') return Clock;
    if (status === 'danger') return AlertTriangle;
    return Shield;
  };

  return (
    <div className="bg-gradient-to-br from-slate-900/95 to-slate-950/95 backdrop-blur-xl border border-slate-800/50 rounded-2xl p-5 shadow-2xl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="relative">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center border border-blue-500/30 shadow-lg shadow-blue-500/20">
            <Users className="w-6 h-6 text-blue-400" />
          </div>
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full border-2 border-slate-900 animate-pulse shadow-lg shadow-blue-500/50"></div>
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">
            {lang === 'rw' ? 'Umuryango w\'ubuziranenge' : 'Family Safety Network'}
          </h3>
          <p className="text-xs text-slate-400">
            {lang === 'rw' ? 'Abagabo 4/4 barakora' : '4/4 members online'}
          </p>
        </div>
      </div>

      {/* Family Members */}
      <div className="space-y-3">
        {familyMembers.map((member) => {
          const StatusIcon = getStatusIcon(member.status);
          const statusColor = getStatusColor(member.status);
          
          return (
            <div
              key={member.id}
              className="p-3 rounded-xl bg-slate-800/30 border border-slate-700/50 hover:border-${statusColor}-500/50 transition-all hover:scale-105 group"
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-${statusColor}-500/20 to-${statusColor}-600/20 flex items-center justify-center text-xl border border-${statusColor}-500/30">
                    {member.avatar}
                  </div>
                  <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-${statusColor}-500 rounded-full border-2 border-slate-900 ${
                    member.status === 'warning' ? 'animate-pulse' : ''
                  }`}></div>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-semibold text-white">{member.name}</h4>
                    <StatusIcon className={`w-4 h-4 text-${statusColor}-400`} />
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <MapPin className="w-3 h-3" />
                    <span>{member.location}</span>
                    <span>•</span>
                    <span>{member.lastSeen}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* View Network Button */}
      <button className="w-full mt-4 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 hover:from-blue-500/30 hover:to-purple-500/30 border border-blue-500/30 text-blue-400 text-sm font-semibold transition-all hover:shadow-lg hover:shadow-blue-500/20">
        <Shield className="w-4 h-4" />
        {lang === 'rw' ? 'Reba Umuryango w\'ubuziranenge' : 'View Family Network'}
      </button>
    </div>
  );
};

export default FamilySafetyNetworkPanel;
