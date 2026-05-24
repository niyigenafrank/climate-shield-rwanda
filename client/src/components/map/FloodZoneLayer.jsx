import React from 'react';
import { Circle, Popup } from 'react-leaflet';
import L from 'leaflet';

const FloodZoneLayer = ({ floodZones, animationFrame }) => {
  if (!floodZones || floodZones.length === 0) return null;

  const getFloodColor = (severity) => {
    const colors = {
      low: '#3B82F6',
      medium: '#06B6D4',
      high: '#F97316',
      critical: '#DC2626',
    };
    return colors[severity] || '#3B82F6';
  };

  const getFloodOpacity = (severity) => {
    const opacities = {
      low: 0.15,
      medium: 0.25,
      high: 0.35,
      critical: 0.45,
    };
    return opacities[severity] || 0.2;
  };

  const getFloodGlow = (severity) => {
    const glows = {
      low: 'rgba(59, 130, 246, 0.3)',
      medium: 'rgba(6, 182, 212, 0.4)',
      high: 'rgba(249, 115, 22, 0.5)',
      critical: 'rgba(220, 38, 38, 0.6)',
    };
    return glows[severity] || 'rgba(59, 130, 246, 0.3)';
  };

  const getWaterLevel = (severity) => {
    const levels = {
      low: '0.5-1m',
      medium: '1-2m',
      high: '2-4m',
      critical: '4m+',
    };
    return levels[severity] || 'Unknown';
  };

  const getSeverityIcon = (severity) => {
    const icons = {
      low: '💧',
      medium: '🌊',
      high: '⚠️',
      critical: '🚨',
    };
    return icons[severity] || '💧';
  };

  return (
    <>
      {floodZones.map((zone, index) => (
        <React.Fragment key={`${zone.province}-${index}`}>
          {/* Outer glow effect */}
          <Circle
            center={zone.coordinates}
            radius={zone.radius * 1.2}
            pathOptions={{
              color: 'transparent',
              fillColor: getFloodGlow(zone.severity),
              fillOpacity: 0.3,
              weight: 0,
              className: zone.severity === 'critical' ? 'animate-pulse' : '',
            }}
          />
          
          {/* Main flood zone */}
          <Circle
            center={zone.coordinates}
            radius={zone.radius}
            pathOptions={{
              color: getFloodColor(zone.severity),
              fillColor: getFloodColor(zone.severity),
              fillOpacity: getFloodOpacity(zone.severity),
              weight: 3,
              dashArray: zone.severity === 'critical' ? '15, 8' : null,
              className: zone.severity === 'critical' ? 'animate-pulse' : '',
            }}
          >
            <Popup className="flood-popup">
              <div className="min-w-[240px] p-2">
                <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-200">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center text-2xl" style={{ backgroundColor: getFloodColor(zone.severity) + '20' }}>
                    {getSeverityIcon(zone.severity)}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-gray-900">Flood Zone</h3>
                    <p className="text-xs text-gray-600">{zone.province}</p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600 font-medium">Severity:</span>
                    <span
                      className="text-xs font-bold px-3 py-1 rounded-full text-white shadow-md"
                      style={{
                        backgroundColor: getFloodColor(zone.severity),
                        boxShadow: `0 0 10px ${getFloodColor(zone.severity)}40`,
                      }}
                    >
                      {zone.severity.toUpperCase()}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600 font-medium">Water Level:</span>
                    <span className="text-xs font-semibold text-gray-900">{getWaterLevel(zone.severity)}</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600 font-medium">Affected Area:</span>
                    <span className="text-xs font-semibold text-gray-900">{zone.affectedArea.toFixed(1)} km²</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600 font-medium">Radius:</span>
                    <span className="text-xs font-semibold text-gray-900">{(zone.radius / 1000).toFixed(1)} km</span>
                  </div>
                </div>

                {zone.severity === 'critical' && (
                  <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg shadow-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🚨</span>
                      <p className="text-xs font-bold text-red-700">EVACUATION REQUIRED</p>
                    </div>
                    <p className="text-[10px] text-red-600 mt-1">Move to higher ground immediately</p>
                  </div>
                )}

                <div className="text-[10px] text-gray-400 mt-3 pt-2 border-t border-gray-100">
                  Last updated: {new Date().toLocaleTimeString()}
                </div>
              </div>
            </Popup>
          </Circle>
        </React.Fragment>
      ))}
    </>
  );
};

export default FloodZoneLayer;
