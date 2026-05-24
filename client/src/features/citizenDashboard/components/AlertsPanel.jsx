import React, { useState, useEffect } from 'react';
import { useVoiceNavigation } from '../context/VoiceNavigationContext';

// Simple SVG icons
const Bell = ({ className }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
  </svg>
);

const X = ({ className }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const AlertTriangle = ({ className }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
    <line x1="12" y1="9" x2="12" y2="13"></line>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

const AlertsPanel = ({ lang = 'en', onClose }) => {
  const { speak, announceAlert } = useVoiceNavigation();
  
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: 'Flood Warning',
      severity: 'critical',
      location: 'Western Province, Rusizi District',
      description: 'Heavy rainfall expected to cause flooding in low-lying areas. Evacuation recommended for residents near river banks.',
      time: '10 minutes ago',
      isActive: true
    },
    {
      id: 2,
      type: 'Landslide Alert',
      severity: 'high',
      location: 'Northern Province, Musanze District',
      description: 'Unstable terrain detected. Avoid hilly areas and stay away from steep slopes.',
      time: '25 minutes ago',
      isActive: true
    },
    {
      id: 3,
      type: 'Storm Warning',
      severity: 'medium',
      location: 'Eastern Province, Kayonza District',
      description: 'Strong winds and thunderstorms expected. Secure loose objects and stay indoors.',
      time: '1 hour ago',
      isActive: true
    },
    {
      id: 4,
      type: 'Heat Advisory',
      severity: 'low',
      location: 'Kigali City',
      description: 'High temperatures expected. Stay hydrated and avoid prolonged sun exposure.',
      time: '2 hours ago',
      isActive: false
    }
  ]);

  const [selectedAlert, setSelectedAlert] = useState(null);
  const [showGlobalBanner, setShowGlobalBanner] = useState(false);

  const handleAlertClick = (alert) => {
    setSelectedAlert(alert);
    speak(`${alert.type} alert for ${alert.location}`);
  };

  const handleDismissAlert = (alertId) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, isActive: false } : alert
    ));
    speak('Alert dismissed');
  };

  const handleReadAlerts = () => {
    const activeAlerts = alerts.filter(a => a.isActive);
    if (activeAlerts.length === 0) {
      speak('No active alerts at this time');
      return;
    }
    
    speak(`You have ${activeAlerts.length} active alert${activeAlerts.length > 1 ? 's' : ''}`);
    activeAlerts.forEach((alert, index) => {
      setTimeout(() => {
        speak(`${alert.type} in ${alert.location}. ${alert.description}`);
      }, (index + 1) * 4000);
    });
  };

  const getSeverityColor = (severity) => {
    const colors = {
      critical: 'bg-red-500/20 text-red-400 border-red-500/50',
      high: 'bg-orange-500/20 text-orange-400 border-orange-500/50',
      medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50',
      low: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50'
    };
    return colors[severity] || colors.medium;
  };

  const getSeverityDot = (severity) => {
    const colors = {
      critical: 'bg-red-500',
      high: 'bg-orange-500',
      medium: 'bg-yellow-500',
      low: 'bg-emerald-500'
    };
    return colors[severity] || colors.medium;
  };

  const activeAlertsCount = alerts.filter(a => a.isActive).length;

  return (
    <>
      {/* Global Alert Banner */}
      {showGlobalBanner && (
        <div 
          className="fixed top-0 left-0 right-0 bg-red-600/95 backdrop-blur-sm border-b border-red-500/50 z-[60] p-4 animate-pulse"
          role="alert"
          aria-live="assertive"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-white" />
              <span className="text-white font-semibold">
                {selectedAlert?.type || 'Active Alert'} - {selectedAlert?.location || 'Your Area'}
              </span>
            </div>
            <button
              onClick={() => setShowGlobalBanner(false)}
              className="p-2 rounded-lg hover:bg-red-700 transition-colors text-white"
              aria-label="Dismiss alert banner"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Alerts Modal */}
      <div 
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="alerts-panel-title"
      >
        <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-700">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Bell className="w-6 h-6 text-emerald-400" />
                {activeAlertsCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {activeAlertsCount}
                  </span>
                )}
              </div>
              <div>
                <h2 id="alerts-panel-title" className="text-xl font-bold text-white">
                  Active Alerts
                </h2>
                <p className="text-sm text-slate-400">
                  {activeAlertsCount} active alert{activeAlertsCount !== 1 ? 's' : ''}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleReadAlerts}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/50 transition-colors"
                aria-label="Read all alerts aloud"
              >
                <Bell className="w-4 h-4" />
                Read Aloud
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-slate-800 transition-colors text-slate-400 hover:text-white"
                aria-label="Close alerts panel"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Alerts List */}
          <div className="p-6 space-y-4">
            {alerts.filter(a => a.isActive).length === 0 ? (
              <div className="text-center py-12">
                <Bell className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400">No active alerts at this time</p>
              </div>
            ) : (
              alerts
                .filter(a => a.isActive)
                .map((alert) => (
                  <div
                    key={alert.id}
                    onClick={() => handleAlertClick(alert)}
                    className={`p-4 rounded-lg border cursor-pointer transition-all hover:border-slate-500 ${
                      selectedAlert?.id === alert.id ? 'border-emerald-500/50 bg-slate-800' : 'border-slate-700 bg-slate-900/50'
                    }`}
                    role="button"
                    tabIndex={0}
                    aria-label={`${alert.type} alert in ${alert.location}. ${alert.description}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleAlertClick(alert);
                      }
                    }}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className={`w-2 h-2 rounded-full ${getSeverityDot(alert.severity)}`} />
                          <h3 className="font-semibold text-white">{alert.type}</h3>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${getSeverityColor(alert.severity)}`}>
                            {alert.severity.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-sm text-slate-300 mb-2">{alert.location}</p>
                        <p className="text-sm text-slate-400">{alert.description}</p>
                        <p className="text-xs text-slate-500 mt-2">{alert.time}</p>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDismissAlert(alert.id);
                        }}
                        className="p-2 rounded-lg hover:bg-slate-800 transition-colors text-slate-400 hover:text-white"
                        aria-label={`Dismiss ${alert.type} alert`}
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
            )}
          </div>

          {/* Dismissed Alerts Section */}
          {alerts.filter(a => !a.isActive).length > 0 && (
            <div className="px-6 pb-6">
              <button
                onClick={() => setAlerts(prev => prev.map(a => ({ ...a, isActive: true })))}
                className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                aria-label="Restore all dismissed alerts"
              >
                Restore {alerts.filter(a => !a.isActive).length} dismissed alert{alerts.filter(a => !a.isActive).length > 1 ? 's' : ''}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Alert Detail Modal */}
      {selectedAlert && (
        <div 
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[55] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="alert-detail-title"
        >
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 id="alert-detail-title" className="text-xl font-bold text-white">
                  {selectedAlert.type}
                </h3>
                <button
                  onClick={() => setSelectedAlert(null)}
                  className="p-2 rounded-lg hover:bg-slate-800 transition-colors text-slate-400 hover:text-white"
                  aria-label="Close alert details"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <span className={`inline-block px-3 py-1 rounded-lg text-sm font-semibold border ${getSeverityColor(selectedAlert.severity)}`}>
                    {selectedAlert.severity.toUpperCase()} SEVERITY
                  </span>
                </div>
                
                <div>
                  <p className="text-sm text-slate-400 mb-1">Location</p>
                  <p className="text-white">{selectedAlert.location}</p>
                </div>
                
                <div>
                  <p className="text-sm text-slate-400 mb-1">Description</p>
                  <p className="text-white">{selectedAlert.description}</p>
                </div>
                
                <div>
                  <p className="text-sm text-slate-400 mb-1">Issued</p>
                  <p className="text-white">{selectedAlert.time}</p>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => {
                    setShowGlobalBanner(true);
                    setSelectedAlert(null);
                    announceAlert(`${selectedAlert.type} in ${selectedAlert.location}`, selectedAlert.severity);
                  }}
                  className="flex-1 px-4 py-3 rounded-lg bg-red-500 hover:bg-red-600 text-white font-medium transition-colors"
                  aria-label="Acknowledge and display alert"
                >
                  Acknowledge Alert
                </button>
                <button
                  onClick={() => setSelectedAlert(null)}
                  className="flex-1 px-4 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-medium transition-colors"
                  aria-label="Close alert details"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AlertsPanel;
