import React, { useState, useEffect } from 'react';
import { useAdminDashboard } from '../context/AdminDashboardContext';

// Simple SVG icons
const AlertTriangle = ({ className }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
    <line x1="12" y1="9" x2="12" y2="13"></line>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

const Map = ({ className }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 18"></polygon>
    <line x1="12" y1="3" x2="12" y2="21"></line>
  </svg>
);

const Users = ({ className }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
  </svg>
);

const Home = ({ className }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
    <polyline points="9 22 9 12 15 12 15 22"></polyline>
  </svg>
);

const Satellite = ({ className }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
    <path d="M2 12h20"></path>
  </svg>
);

const Shield = ({ className }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
  </svg>
);

const TrendingUp = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
    <polyline points="17 6 23 6 23 12"></polyline>
  </svg>
);

const AdminHeader = () => {
  const { metrics } = useAdminDashboard();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDateTime = (date) => {
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }) + ' CAT';
  };

  const generateSparklinePath = (data, color) => {
    if (!data || data.length < 2) return '';
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    
    const points = data.map((value, index) => {
      const x = (index / (data.length - 1)) * 100;
      const y = 100 - ((value - min) / range) * 100;
      return `${x},${y}`;
    }).join(' ');
    
    return points;
  };

  const monitoringCards = [
    {
      key: 'activeAlerts',
      label: 'Active Alerts',
      value: metrics.activeAlerts.value,
      change: metrics.activeAlerts.change,
      icon: AlertTriangle,
      color: 'red',
      trend: metrics.activeAlerts.trend
    },
    {
      key: 'affectedDistricts',
      label: 'Affected Districts',
      value: metrics.affectedDistricts.value,
      change: metrics.affectedDistricts.change,
      icon: Map,
      color: 'orange',
      trend: metrics.affectedDistricts.trend
    },
    {
      key: 'populationAtRisk',
      label: 'Population at Risk',
      value: metrics.populationAtRisk.value.toLocaleString(),
      change: metrics.populationAtRisk.change,
      icon: Users,
      color: 'purple',
      trend: metrics.populationAtRisk.trend
    },
    {
      key: 'activeShelters',
      label: 'Active Shelters',
      value: metrics.activeShelters.value,
      change: metrics.activeShelters.change,
      icon: Home,
      color: 'emerald',
      trend: metrics.activeShelters.trend
    },
    {
      key: 'satelliteScans',
      label: 'Satellite Scans',
      value: `${metrics.satelliteScans.value}%`,
      change: metrics.satelliteScans.change,
      icon: Satellite,
      color: 'blue',
      trend: metrics.satelliteScans.trend
    },
    {
      key: 'systemHealth',
      label: 'System Health',
      value: `${metrics.systemHealth.value}%`,
      change: metrics.systemHealth.change,
      icon: Shield,
      color: 'emerald',
      trend: metrics.systemHealth.trend
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      red: { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/50', line: 'stroke-red-400' },
      orange: { bg: 'bg-orange-500/20', text: 'text-orange-400', border: 'border-orange-500/50', line: 'stroke-orange-400' },
      purple: { bg: 'bg-purple-500/20', text: 'text-purple-400', border: 'border-purple-500/50', line: 'stroke-purple-400' },
      emerald: { bg: 'bg-emerald-500/20', text: 'text-emerald-400', border: 'border-emerald-500/50', line: 'stroke-emerald-400' },
      blue: { bg: 'bg-blue-500/20', text: 'text-blue-400', border: 'border-blue-500/50', line: 'stroke-blue-400' }
    };
    return colors[color] || colors.emerald;
  };

  return (
    <div className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">ADMIN DASHBOARD</h1>
          <p className="text-sm text-slate-400 mt-1">{formatDateTime(currentTime)}</p>
        </div>
      </div>

      {/* Monitoring Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {monitoringCards.map((card) => {
          const Icon = card.icon;
          const colors = getColorClasses(card.color);
          return (
            <div key={card.key} className="bg-[#0c1424] border border-slate-800 rounded-xl p-4 hover:border-slate-700 transition-all">
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-lg ${colors.bg} ${colors.text} flex items-center justify-center`}>
                  <Icon className="w-5 h-5" />
                </div>
                <svg className="w-16 h-8" viewBox="0 0 100 40">
                  <polyline
                    points={generateSparklinePath(card.trend)}
                    fill="none"
                    className={colors.line}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="text-2xl font-bold text-white mb-1">{card.value}</div>
              <div className="text-xs text-slate-400">{card.label}</div>
              <div className="text-[10px] text-slate-500 mt-1">{card.change}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AdminHeader;
