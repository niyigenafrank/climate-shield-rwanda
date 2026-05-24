import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../utils/constants';
import { useDashboard } from '../context/DashboardContext';

// Simple SVG icons
const LayoutDashboard = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="7" height="9" x="3" y="3" rx="1"></rect>
    <rect width="7" height="5" x="14" y="3" rx="1"></rect>
    <rect width="7" height="9" x="14" y="12" rx="1"></rect>
    <rect width="7" height="5" x="3" y="16" rx="1"></rect>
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

const Satellite = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M13 2L3 14h9l-1 8"></path>
    <path d="M2 13h15"></path>
    <path d="M10 9l3 3"></path>
  </svg>
);

const Cloud = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.5 19c0-1.7-1.3-3-3-3h-11c-1.7 0-3 1.3-3 3s1.3 3 3 3h11c1.7 0 3-1.3 3-3z" />
    <path d="M17.5 16c3 0 5.5-2.5 5.5-5.5S20.5 5 17.5 5c-0.3 0-0.6 0-0.9 0.1C15.8 2.6 13.2 1 10.5 1 6.4 1 3 4.4 3 8.5c0 0.3 0 0.6 0.1 0.9 0.1C1.8 9.1 0 11.4 0 14c0 3.3 2.7 6 6 6h11.5z" />
  </svg>
);

const AlertTriangle = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
    <line x1="12" y1="9" x2="12" y2="13"></line>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

const Route = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="6" cy="12" r="3"></circle>
    <circle cx="18" cy="12" r="3"></circle>
    <path d="M9 12h6"></path>
  </svg>
);

const Home = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
    <polyline points="9 22 9 12 15 12 15 22"></polyline>
  </svg>
);

const Bell = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
  </svg>
);

const FileText = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
    <line x1="16" y1="13" x2="8" y2="13"></line>
    <line x1="16" y1="17" x2="8" y2="17"></line>
    <polyline points="10 9 9 9 8 9"></polyline>
  </svg>
);

const BookOpen = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
  </svg>
);

const Settings = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.72v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
);

const HelpCircle = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

const User = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const Phone = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
  </svg>
);

const DashboardSidebar = ({ activeTab, setActiveTab, isCollapsed, setIsCollapsed, onReportsClick, onAlertsClick, onSettingsClick }) => {
  const navigate = useNavigate();
  const { sosActive, sosModalOpen, sosCountdown, handleSOSClick, confirmSOS, cancelSOS } = useDashboard();
  
  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', badge: null, route: ROUTES.DASHBOARD },
    { id: 'family', icon: Users, label: 'Family Safety Network', badge: 'NEW', badgeColor: 'red', route: ROUTES.DASHBOARD },
    { id: 'satellite', icon: Satellite, label: 'Live Satellite Monitor', badge: null, active: true, route: ROUTES.DASHBOARD },
    { id: 'weather', icon: Cloud, label: 'Weather & Climate', badge: null, route: ROUTES.WEATHER },
    { id: 'learning', icon: BookOpen, label: 'Learning', badge: null, route: ROUTES.LEARN },
    { id: 'risk', icon: AlertTriangle, label: 'Risk Analysis', badge: null, route: ROUTES.DASHBOARD },
    { id: 'routes', icon: Route, label: 'Safe Routes', badge: null, route: ROUTES.DASHBOARD },
    { id: 'shelters', icon: Home, label: 'Shelters', badge: null, route: ROUTES.DASHBOARD },
    { id: 'alerts', icon: Bell, label: 'Alerts & Notifications', badge: '12', badgeColor: 'red', route: ROUTES.DASHBOARD },
    { id: 'reports', icon: FileText, label: 'Reports', badge: null, route: ROUTES.DASHBOARD },
    { id: 'settings', icon: Settings, label: 'Settings', badge: null, route: ROUTES.DASHBOARD },
    { id: 'help', icon: HelpCircle, label: 'Help Center', badge: null, route: ROUTES.ABOUT },
  ];

  const handleNavClick = (item) => {
    setActiveTab(item.id);
    
    // Handle special navigation items
    if (item.id === 'reports' && onReportsClick) {
      onReportsClick();
    } else if (item.id === 'alerts' && onAlertsClick) {
      onAlertsClick();
    } else if (item.id === 'settings' && onSettingsClick) {
      onSettingsClick();
    } else if (item.route) {
      navigate(item.route);
    }
  };

  return (
    <aside className={`fixed left-0 top-0 h-full bg-slate-950 border-r border-slate-800 z-50 transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-72'}`}>
      <div className="flex flex-col h-full">
        {/* Brand Header */}
        <div className="p-4 border-b border-slate-800">
          {!isCollapsed ? (
            <div>
              <h1 className="text-lg font-bold text-emerald-400 tracking-wide">CLIMATE SHIELD RWANDA</h1>
              <p className="text-xs text-slate-400 mt-1">AI-Powered Disaster Protection</p>
            </div>
          ) : (
            <div className="flex items-center justify-center">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                <span className="text-emerald-400 text-lg font-bold">CS</span>
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.active || activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item)}
                className={`w-full flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all relative
                  ${isActive
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/30'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }
                `}
              >
                <Icon className={`w-5 h-5 flex-shrink-0 ${isCollapsed ? 'mx-auto' : 'mr-3'}`} />
                {!isCollapsed && (
                  <>
                    <span className="flex-1 text-left">{item.label}</span>
                    {item.badge && (
                      <span className={`ml-2 px-2 py-0.5 text-[10px] font-bold rounded-full ${
                        item.badgeColor === 'red' ? 'bg-red-500 text-white' : 'bg-emerald-500 text-white'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
                {isCollapsed && item.badge && (
                  <span className={`absolute top-1 right-1 w-2 h-2 rounded-full ${
                    item.badgeColor === 'red' ? 'bg-red-500' : 'bg-emerald-500'
                  }`}></span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="p-4 border-t border-slate-800 space-y-3">
          {/* Citizen Profile Card */}
          {!isCollapsed && (
            <div className="bg-slate-900/50 rounded-xl p-3 border border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center text-white font-bold">
                  UJ
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">UWIMANA Jean</p>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <p className="text-xs text-emerald-400">Online</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SOS Emergency Button */}
          <button 
            onClick={handleSOSClick}
            className={`w-full font-bold py-3 px-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 ${isCollapsed ? 'px-2' : ''} ${
              sosActive 
                ? 'bg-red-500 animate-pulse text-white shadow-red-500/50' 
                : 'bg-red-600 hover:bg-red-700 text-white shadow-red-500/30'
            }`}
          >
            <Phone className="w-5 h-5" />
            {!isCollapsed && (
              <span className="text-sm">{sosActive ? 'SOS SENT' : 'SOS EMERGENCY'}</span>
            )}
          </button>
          {!isCollapsed && (
            <p className="text-xs text-center text-slate-400">{sosActive ? 'Help is on the way' : 'Tap for Immediate Help'}</p>
          )}

          {/* SOS Modal */}
          {sosModalOpen && (
            <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100]">
              <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 max-w-sm mx-4 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/20 flex items-center justify-center">
                  <Phone className="w-8 h-8 text-red-500" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Emergency SOS</h3>
                <p className="text-slate-400 mb-4">Sending SOS with your GPS coordinates to emergency services...</p>
                <div className="text-4xl font-bold text-red-500 mb-6">{sosCountdown}</div>
                <div className="flex gap-3">
                  <button 
                    onClick={cancelSOS}
                    className="flex-1 py-2 px-4 rounded-lg bg-slate-700 hover:bg-slate-600 text-white font-medium transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={confirmSOS}
                    className="flex-1 py-2 px-4 rounded-lg bg-red-600 hover:bg-red-700 text-white font-medium transition-all"
                  >
                    Send Now
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default DashboardSidebar;
