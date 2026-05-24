import React from 'react';

// Simple SVG icons to replace lucide-react
const Home = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
    <polyline points="9 22 9 12 15 12 15 22"></polyline>
  </svg>
);

const Navigation = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
  </svg>
);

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

const NearbySheltersPanel = ({ lang }) => {
  const shelters = [
    {
      id: 1,
      name: 'Gisenyi Primary School',
      distance: '2.3 km',
      capacity: 500,
      occupancy: 120,
      status: 'open',
      direction: 'North',
    },
    {
      id: 2,
      name: 'Rubavu Community Center',
      distance: '3.8 km',
      capacity: 800,
      occupancy: 350,
      status: 'open',
      direction: 'East',
    },
    {
      id: 3,
      name: 'Nyundo Sector Shelter',
      distance: '5.2 km',
      capacity: 300,
      occupancy: 280,
      status: 'limited',
      direction: 'South',
    },
  ];

  const getOccupancyColor = (occupancy, capacity) => {
    const rate = occupancy / capacity;
    if (rate > 0.8) return 'red';
    if (rate > 0.5) return 'yellow';
    return 'emerald';
  };

  const getStatusColor = (status) => {
    if (status === 'open') return 'emerald';
    if (status === 'limited') return 'yellow';
    return 'red';
  };

  return (
    <div className="bg-gradient-to-br from-slate-900/95 to-slate-950/95 backdrop-blur-xl border border-slate-800/50 rounded-2xl p-5 shadow-2xl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="relative">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center border border-emerald-500/30 shadow-lg shadow-emerald-500/20">
            <Home className="w-6 h-6 text-emerald-400" />
          </div>
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-slate-900 animate-pulse shadow-lg shadow-emerald-500/50"></div>
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">
            {lang === 'rw' ? 'Ahantu h\'ubuhungiro hahagaze' : 'Nearby Shelters'}
          </h3>
          <p className="text-xs text-slate-400">
            {lang === 'rw' ? 'Ahantu h\'ubuhungiro hahagaze' : 'Recommended safe locations'}
          </p>
        </div>
      </div>

      {/* Shelter Cards */}
      <div className="space-y-3">
        {shelters.map((shelter) => {
          const occupancyColor = getOccupancyColor(shelter.occupancy, shelter.capacity);
          const statusColor = getStatusColor(shelter.status);
          
          return (
            <div
              key={shelter.id}
              className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/50 hover:border-emerald-500/50 transition-all hover:scale-105 group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-white mb-1">{shelter.name}</h4>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <MapPin className="w-3 h-3" />
                    <span>{shelter.distance}</span>
                    <span>•</span>
                    <span>{shelter.direction}</span>
                  </div>
                </div>
                <div className={`px-2 py-1 rounded-full text-[10px] font-bold bg-${statusColor}-500/20 text-${statusColor}-400 border border-${statusColor}-500/30`}>
                  {shelter.status.toUpperCase()}
                </div>
              </div>

              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-slate-400" />
                  <span className="text-xs text-slate-400">
                    {shelter.occupancy} / {shelter.capacity}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-${occupancyColor}-500 transition-all`}
                      style={{ width: `${(shelter.occupancy / shelter.capacity) * 100}%` }}
                    />
                  </div>
                  <span className={`text-xs font-semibold text-${occupancyColor}-400`}>
                    {Math.round((shelter.occupancy / shelter.capacity) * 100)}%
                  </span>
                </div>
              </div>

              <button className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 hover:from-emerald-500/30 hover:to-cyan-500/30 border border-emerald-500/30 text-emerald-400 text-xs font-semibold transition-all hover:shadow-lg hover:shadow-emerald-500/20 group-hover:scale-105">
                <Navigation className="w-4 h-4" />
                {lang === 'rw' ? 'Kurebera inzira' : 'Get Directions'}
              </button>
            </div>
          );
        })}
      </div>

      {/* View All Button */}
      <button className="w-full mt-4 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50 hover:border-emerald-500/50 text-slate-400 hover:text-emerald-400 text-sm font-semibold transition-all">
        <Shield className="w-4 h-4" />
        {lang === 'rw' ? 'Reba ahantu hose h\'ubuhungiro' : 'View All Shelters'}
      </button>
    </div>
  );
};

export default NearbySheltersPanel;
