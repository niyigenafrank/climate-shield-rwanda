import React from 'react';
import { useAdminDashboard } from '../context/AdminDashboardContext';

// Simple SVG icons
const Activity = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
  </svg>
);

const Shield = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
  </svg>
);

const AdminBottomWidgets = () => {
  const { rainfallData, populationByProvince, shelterCapacity, activityLogs } = useAdminDashboard();

  const getStatusColor = (status) => {
    const colors = {
      red: 'bg-red-500',
      orange: 'bg-orange-500',
      yellow: 'bg-yellow-500',
      green: 'bg-emerald-500'
    };
    return colors[status] || colors.green;
  };

  const getLogTypeColor = (type) => {
    const colors = {
      system: 'text-blue-400',
      alert: 'text-red-400',
      report: 'text-emerald-400'
    };
    return colors[type] || colors.system;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
      {/* Rainfall Overview Chart */}
      <div className="lg:col-span-1 bg-[#0c1424] border border-slate-800 rounded-xl p-4">
        <h3 className="text-sm font-semibold text-white mb-4">Rainfall Overview</h3>
        <div className="space-y-3">
          {rainfallData.map((item) => (
            <div key={item.district} className="flex items-center gap-3">
              <span className="text-xs text-slate-400 w-20 truncate">{item.district}</span>
              <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-500 rounded-full transition-all"
                  style={{ width: `${(item.rainfall / 150) * 100}%` }}
                />
              </div>
              <span className="text-xs text-slate-300 w-12 text-right">{item.rainfall}mm</span>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-3 border-t border-slate-800">
          <div className="flex justify-between text-[10px] text-slate-500">
            <span>0mm</span>
            <span>150mm</span>
          </div>
        </div>
      </div>

      {/* Population at Risk by Province */}
      <div className="lg:col-span-1 bg-[#0c1424] border border-slate-800 rounded-xl p-4">
        <h3 className="text-sm font-semibold text-white mb-4">Population at Risk by Province</h3>
        <div className="space-y-3">
          {populationByProvince.map((item) => (
            <div key={item.province}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-slate-400">{item.province}</span>
                <span className="text-xs text-slate-300">{item.population.toLocaleString()}</span>
              </div>
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full ${getStatusColor(item.status)} rounded-full transition-all`}
                  style={{ width: `${(item.population / 125456) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Shelter Capacity Summary */}
      <div className="lg:col-span-1 bg-[#0c1424] border border-slate-800 rounded-xl p-4">
        <h3 className="text-sm font-semibold text-white mb-4">Shelter Capacity Summary</h3>
        <div className="flex items-center gap-4">
          {/* Radial Capacity Indicator */}
          <div className="relative w-20 h-20">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="40" cy="40" r="35" stroke="currentColor" strokeWidth="8" fill="none" className="text-slate-700" />
              <circle
                cx="40" cy="40" r="35"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 35}`}
                strokeDashoffset={`${2 * Math.PI * 35 * (1 - shelterCapacity.percentage / 100)}`}
                strokeLinecap="round"
                className="text-emerald-500"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-lg font-bold text-emerald-400">{shelterCapacity.percentage}%</span>
            </div>
          </div>

          {/* Capacity Details */}
          <div className="flex-1 space-y-2">
            <div className="flex justify-between">
              <span className="text-xs text-slate-400">Total Capacity</span>
              <span className="text-xs text-white font-medium">{shelterCapacity.total.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs text-slate-400">Occupied</span>
              <span className="text-xs text-emerald-400 font-medium">{shelterCapacity.occupied.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs text-slate-400">Available</span>
              <span className="text-xs text-blue-400 font-medium">{shelterCapacity.available.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* System Activity Log Feed */}
      <div className="lg:col-span-1 bg-[#0c1424] border border-slate-800 rounded-xl p-4">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="w-5 h-5 text-emerald-400" />
          <h3 className="text-sm font-semibold text-white">System Activity Log</h3>
        </div>
        <div className="space-y-3 max-h-40 overflow-y-auto">
          {activityLogs.map((log) => (
            <div key={log.id} className="flex items-start gap-2">
              <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${getLogTypeColor(log.type).replace('text-', 'bg-')}`} />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-slate-300 truncate">{log.message}</p>
                <span className="text-[10px] text-slate-500">{log.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminBottomWidgets;
