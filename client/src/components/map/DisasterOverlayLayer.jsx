import React from 'react';
import { CircleMarker, Popup } from 'react-leaflet';
import L from 'leaflet';

const DisasterOverlayLayer = ({ satelliteData, alerts, animationFrame }) => {
  if (!satelliteData || !alerts) return null;

  const getSeverityColor = (severity) => {
    const colors = {
      low: '#10B981',
      medium: '#F59E0B',
      high: '#EF4444',
      critical: '#DC2626',
    };
    return colors[severity] || '#6B7280';
  };

  const getSeverityOpacity = (severity) => {
    const opacities = {
      low: 0.15,
      medium: 0.25,
      high: 0.35,
      critical: 0.45,
    };
    return opacities[severity] || 0.2;
  };

  const getSeverityGlow = (severity) => {
    const glows = {
      low: 'rgba(16, 185, 129, 0.4)',
      medium: 'rgba(245, 158, 11, 0.5)',
      high: 'rgba(239, 68, 68, 0.6)',
      critical: 'rgba(220, 38, 38, 0.7)',
    };
    return glows[severity] || 'rgba(107, 114, 128, 0.4)';
  };

  const getRadius = (severity) => {
    const radii = {
      low: 15000,
      medium: 25000,
      high: 35000,
      critical: 50000,
    };
    return radii[severity] || 20000;
  };

  const getSeverityIcon = (severity) => {
    const icons = {
      low: '✓',
      medium: '⚠️',
      high: '⚡',
      critical: '🚨',
    };
    return icons[severity] || '⚠️';
  };

  const pulseAnimation = (severity) => {
    if (severity === 'critical') {
      return {
        animation: 'pulse-critical 2s infinite',
      };
    }
    if (severity === 'high') {
      return {
        animation: 'pulse-high 3s infinite',
      };
    }
    return {};
  };

  return (
    <>
      {alerts.map((alert) => (
        <React.Fragment key={alert.id}>
          {/* Outer glow effect */}
          <CircleMarker
            center={alert.coordinates}
            radius={getRadius(alert.severity) / 1000 * 1.3}
            pathOptions={{
              color: 'transparent',
              fillColor: getSeverityGlow(alert.severity),
              fillOpacity: 0.3,
              weight: 0,
              className: alert.severity === 'critical' ? 'animate-pulse-critical' : '',
            }}
          />
          
          {/* Main disaster marker */}
          <CircleMarker
            center={alert.coordinates}
            radius={getRadius(alert.severity) / 1000}
            pathOptions={{
              color: getSeverityColor(alert.severity),
              fillColor: getSeverityColor(alert.severity),
              fillOpacity: getSeverityOpacity(alert.severity),
              weight: 3,
              className: alert.severity === 'critical' ? 'animate-pulse-critical' : alert.severity === 'high' ? 'animate-pulse-high' : '',
            }}
          >
            <Popup className="disaster-popup">
              <div className="min-w-[260px] p-3">
                <div className="flex items-center gap-3 mb-3 pb-3 border-b border-gray-200">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ backgroundColor: getSeverityColor(alert.severity) + '20', border: `2px solid ${getSeverityColor(alert.severity)}` }}>
                    {getSeverityIcon(alert.severity)}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-gray-900">{alert.title}</h3>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full text-white`} style={{ backgroundColor: getSeverityColor(alert.severity) }}>
                      {alert.severity.toUpperCase()}
                    </span>
                  </div>
                </div>
                
                <p className="text-xs text-gray-700 mb-3 leading-relaxed">{alert.message}</p>
                
                <div className="bg-gray-50 rounded-lg p-3 mb-3">
                  <div className="text-xs font-semibold text-gray-700 mb-1">Recommendation:</div>
                  <p className="text-xs text-gray-600 leading-relaxed">{alert.recommendation}</p>
                </div>

                {alert.severity === 'critical' && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🚨</span>
                      <p className="text-xs font-bold text-red-700">IMMEDIATE ACTION REQUIRED</p>
                    </div>
                  </div>
                )}

                <div className="text-[10px] text-gray-400 mt-3 pt-3 border-t border-gray-100">
                  {new Date(alert.timestamp).toLocaleString()}
                </div>
              </div>
            </Popup>
          </CircleMarker>
        </React.Fragment>
      ))}

      <style>{`
        @keyframes pulse-critical {
          0%, 100% {
            opacity: 0.6;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.15);
          }
        }
        @keyframes pulse-high {
          0%, 100% {
            opacity: 0.5;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.1);
          }
        }
        @keyframes neon-glow {
          0%, 100% {
            box-shadow: 0 0 5px currentColor, 0 0 10px currentColor, 0 0 15px currentColor;
          }
          50% {
            box-shadow: 0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor;
          }
        }
        .animate-pulse-critical {
          animation: pulse-critical 1.5s ease-in-out infinite;
        }
        .animate-pulse-high {
          animation: pulse-high 2s ease-in-out infinite;
        }
        .leaflet-popup-content-wrapper {
          border-radius: 16px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
        }
        .leaflet-popup-content {
          margin: 0;
          border-radius: 16px;
        }
      `}</style>
    </>
  );
};

export default DisasterOverlayLayer;
