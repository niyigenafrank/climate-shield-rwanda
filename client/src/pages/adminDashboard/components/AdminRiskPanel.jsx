import React from 'react';
import { useAdminDashboard } from '../context/AdminDashboardContext';

// Simple SVG icons
const Brain = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"></path>
    <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"></path>
  </svg>
);

const ChevronRight = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
);

const AlertTriangle = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
    <line x1="12" y1="9" x2="12" y2="13"></line>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

const AdminRiskPanel = () => {
  const { aiRiskScore, aiRiskAnalysis, disasterBreakdown, recentAlerts } = useAdminDashboard();

  return (
    <div className="space-y-4">
      {/* AI Risk Analysis Panel */}
      <div className="bg-[#0c1424] border border-slate-800 rounded-xl p-4">
        <div className="flex items-center gap-2 mb-4">
          <Brain className="w-5 h-5 text-emerald-400" />
          <h3 className="text-sm font-semibold text-white">AI Risk Analysis</h3>
        </div>

        {/* Radial Progress */}
        <div className="flex items-center justify-center mb-4">
          <div className="relative w-32 h-32">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="12" fill="none" className="text-slate-700" />
              <circle
                cx="64" cy="64" r="56"
                stroke="currentColor"
                strokeWidth="12"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 56}`}
                strokeDashoffset={`${2 * Math.PI * 56 * (1 - aiRiskScore / 100)}`}
                strokeLinecap="round"
                className="text-red-500"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-red-400">{aiRiskScore}%</span>
              <span className="text-[10px] text-slate-400">Risk Score (High)</span>
            </div>
          </div>
        </div>

        {/* Analysis Text */}
        <div className="mb-4">
          <p className="text-xs text-slate-300 leading-relaxed">
            High probability of flooding in Western Province and parts of Nyamasheke, Rubavu, Rusizi. Landslide risk also elevated in Musanze and Nyabihu.
          </p>
        </div>

        {/* Action Button */}
        <button className="w-full bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/50 rounded-lg py-2 px-4 text-xs font-semibold transition-all flex items-center justify-center gap-2 group">
          View Full Analysis
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Disaster Breakdown Donut Chart */}
      <div className="bg-[#0c1424] border border-slate-800 rounded-xl p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-white">Disaster Breakdown</h3>
          <span className="text-xs text-slate-400">72 Total</span>
        </div>

        <div className="flex items-center gap-4">
          {/* Donut Chart */}
          <div className="relative w-24 h-24">
            <svg className="w-full h-full transform -rotate-90">
              {disasterBreakdown.map((item, index) => {
                const offset = disasterBreakdown.slice(0, index).reduce((acc, curr) => acc + curr.percentage, 0);
                const circumference = 2 * Math.PI * 40;
                const strokeDasharray = `${(item.percentage / 100) * circumference} ${circumference}`;
                const strokeDashoffset = -((offset / 100) * circumference);
                
                return (
                  <circle
                    key={item.type}
                    cx="48" cy="48" r="40"
                    stroke={item.color}
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray={strokeDasharray}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                  />
                );
              })}
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-lg font-bold text-white">72</span>
            </div>
          </div>

          {/* Legend */}
          <div className="flex-1 space-y-2">
            {disasterBreakdown.map((item) => (
              <div key={item.type} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-xs text-slate-300">{item.type}</span>
                </div>
                <span className="text-xs text-slate-400">{item.count} ({item.percentage}%)</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Alerts List */}
      <div className="bg-[#0c1424] border border-slate-800 rounded-xl p-4">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="w-5 h-5 text-emerald-400" />
          <h3 className="text-sm font-semibold text-white">Recent Alerts</h3>
        </div>

        <div className="space-y-3 max-h-48 overflow-y-auto">
          {recentAlerts.map((alert) => (
            <div
              key={alert.id}
              className="bg-slate-900/50 border border-slate-700/50 rounded-lg p-3 hover:border-slate-600/50 transition-all"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <p className="text-xs font-semibold text-white">{alert.title}</p>
                  <p className={`text-[10px] mt-1 ${
                    alert.color === 'red' ? 'text-red-400' : 'text-orange-400'
                  }`}>
                    {alert.severity}
                  </p>
                </div>
                <span className="text-[10px] text-slate-500 flex-shrink-0">{alert.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminRiskPanel;
