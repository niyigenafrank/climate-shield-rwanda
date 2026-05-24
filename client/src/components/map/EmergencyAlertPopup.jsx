import React, { useState, useEffect } from 'react';

const EmergencyAlertPopup = ({ criticalAlerts, onDismiss, onAction }) => {
  const [visibleAlerts, setVisibleAlerts] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (criticalAlerts && criticalAlerts.length > 0) {
      setVisibleAlerts(criticalAlerts);
      setCurrentIndex(0);
    }
  }, [criticalAlerts]);

  const handleDismiss = (alertId) => {
    setVisibleAlerts(prev => prev.filter(alert => alert.id !== alertId));
    if (onDismiss) onDismiss(alertId);
  };

  const handleNext = () => {
    if (currentIndex < visibleAlerts.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleAction = (alert) => {
    if (onAction) onAction(alert);
  };

  if (visibleAlerts.length === 0) return null;

  const currentAlert = visibleAlerts[currentIndex];

  const getAlertIcon = (type) => {
    const icons = {
      flood: '🌊',
      storm: '🌀',
      landslide: '⛰️',
      heatwave: '🔥',
      earthquake: '🌋',
      wildfire: '🔥',
    };
    return icons[type] || '⚠️';
  };

  const getAlertColor = (severity) => {
    const colors = {
      low: { bg: 'rgba(59, 130, 246, 0.95)', border: '#3B82F6', glow: 'rgba(59, 130, 246, 0.5)' },
      medium: { bg: 'rgba(245, 158, 11, 0.95)', border: '#F59E0B', glow: 'rgba(245, 158, 11, 0.5)' },
      high: { bg: 'rgba(249, 115, 22, 0.95)', border: '#F97316', glow: 'rgba(249, 115, 22, 0.5)' },
      critical: { bg: 'rgba(220, 38, 38, 0.95)', border: '#DC2626', glow: 'rgba(220, 38, 38, 0.6)' },
    };
    return colors[severity] || { bg: 'rgba(107, 114, 128, 0.95)', border: '#6B7280', glow: 'rgba(107, 114, 128, 0.5)' };
  };

  return (
    <div className="fixed top-3 right-3 sm:top-4 sm:right-4 z-[9999] max-w-md w-full">
      <div
        className="rounded-2xl backdrop-blur-xl border-2 p-3 sm:p-5 animate-slide-in shadow-2xl"
        style={{
          backgroundColor: getAlertColor(currentAlert.severity).bg,
          borderColor: getAlertColor(currentAlert.severity).border,
          boxShadow: `0 0 30px ${getAlertColor(currentAlert.severity).glow}, 0 10px 40px rgba(0, 0, 0, 0.3)`
        }}
      >
        <div className="flex items-start gap-3 sm:gap-4">
          <div className="relative">
            <span className="text-4xl sm:text-5xl animate-pulse block">{getAlertIcon(currentAlert.type)}</span>
            <div className="absolute inset-0 bg-white/20 rounded-full animate-ping" style={{ animationDuration: '1s' }}></div>
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <h3 className="font-bold text-sm sm:text-lg text-white drop-shadow-lg">{currentAlert.title}</h3>
              <span
                className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold text-white shadow-lg"
                style={{
                  backgroundColor: currentAlert.severity === 'critical' ? '#DC2626' : '#F97316',
                  boxShadow: `0 0 15px ${currentAlert.severity === 'critical' ? 'rgba(220, 38, 38, 0.6)' : 'rgba(249, 115, 22, 0.6)'}`
                }}
              >
                {currentAlert.severity.toUpperCase()}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-white/90 mb-3 sm:mb-4 leading-relaxed drop-shadow">{currentAlert.message}</p>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-2 sm:p-3 mb-3 sm:mb-4 border border-white/20">
              <div className="text-[10px] sm:text-xs font-semibold text-white mb-1 flex items-center gap-2">
                <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Recommendation:
              </div>
              <p className="text-[10px] sm:text-xs text-white/90 leading-relaxed">{currentAlert.recommendation}</p>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex gap-1.5 sm:gap-2">
                {visibleAlerts.length > 1 && (
                  <>
                    <button
                      onClick={handlePrevious}
                      disabled={currentIndex === 0}
                      className="px-2 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-white/20 hover:bg-white/30 disabled:opacity-50 text-[10px] sm:text-xs font-semibold text-white border border-white/30 transition-all hover:scale-105 disabled:hover:scale-100"
                    >
                      ← Previous
                    </button>
                    <button
                      onClick={handleNext}
                      disabled={currentIndex === visibleAlerts.length - 1}
                      className="px-2 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-white/20 hover:bg-white/30 disabled:opacity-50 text-[10px] sm:text-xs font-semibold text-white border border-white/30 transition-all hover:scale-105 disabled:hover:scale-100"
                    >
                      Next →
                    </button>
                  </>
                )}
              </div>

              <div className="flex gap-1.5 sm:gap-2">
                <button
                  onClick={() => handleAction(currentAlert)}
                  className="px-3 sm:px-5 py-1.5 sm:py-2 rounded-xl bg-white hover:bg-gray-100 text-gray-900 text-[10px] sm:text-xs font-bold shadow-lg transition-all hover:scale-105 hover:shadow-xl"
                >
                  Take Action
                </button>
                <button
                  onClick={() => handleDismiss(currentAlert.id)}
                  className="px-2 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-white/20 hover:bg-white/30 text-white text-[10px] sm:text-xs font-semibold border border-white/30 transition-all hover:scale-105"
                >
                  Dismiss
                </button>
              </div>
            </div>

            {visibleAlerts.length > 1 && (
              <div className="text-center mt-2 sm:mt-3">
                <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-white/10 border border-white/20">
                  <span className="text-[10px] sm:text-xs text-white font-medium">
                    {currentIndex + 1} of {visibleAlerts.length}
                  </span>
                </div>
              </div>
            )}

            <div className="text-[9px] sm:text-[10px] text-white/60 mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-white/20 flex items-center gap-2">
              <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {new Date(currentAlert.timestamp).toLocaleString()}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slide-in {
          from {
            transform: translateX(120%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes ping {
          75%, 100% {
            transform: scale(2);
            opacity: 0;
          }
        }
        .animate-slide-in {
          animation: slide-in 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .animate-ping {
          animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
      `}</style>
    </div>
  );
};

export default EmergencyAlertPopup;
