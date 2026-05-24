import React from 'react';
import { Circle, Popup } from 'react-leaflet';

const StormTrackingLayer = ({ stormSystems, animationFrame }) => {
  if (!stormSystems || stormSystems.length === 0) return null;

  const getStormColor = (severity) => {
    const colors = {
      low: '#60A5FA',
      medium: '#F59E0B',
      high: '#EF4444',
      critical: '#DC2626',
    };
    return colors[severity] || '#60A5FA';
  };

  const getStormOpacity = (severity) => {
    const opacities = {
      low: 0.2,
      medium: 0.3,
      high: 0.4,
      critical: 0.5,
    };
    return opacities[severity] || 0.3;
  };

  const getWindDirectionArrow = (direction) => {
    const arrows = {
      N: '↑',
      NE: '↗',
      E: '→',
      SE: '↘',
      S: '↓',
      SW: '↙',
      W: '←',
      NW: '↖',
    };
    
    const index = Math.round(direction / 45) % 8;
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    return arrows[directions[index]] || '→';
  };

  const calculateStormPath = (storm) => {
    const path = [];
    const { coordinates, direction, movementSpeed } = storm;
    
    for (let i = 1; i <= 6; i++) {
      const distance = (movementSpeed * i) / 111; // Convert km to degrees
      const angle = (direction * Math.PI) / 180;
      
      path.push([
        coordinates[0] + Math.sin(angle) * distance,
        coordinates[1] + Math.cos(angle) * distance,
      ]);
    }
    
    return path;
  };

  return (
    <>
      {stormSystems.map((storm, index) => (
        <React.Fragment key={`${storm.province}-${index}`}>
          {/* Storm center */}
          <Circle
            center={storm.coordinates}
            radius={storm.windSpeed * 1000}
            pathOptions={{
              color: getStormColor(storm.severity),
              fillColor: getStormColor(storm.severity),
              fillOpacity: getStormOpacity(storm.severity),
              weight: 3,
              className: storm.severity === 'critical' ? 'animate-pulse' : '',
            }}
          >
            <Popup>
              <div className="min-w-[240px]">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">🌀</span>
                  <span className="font-bold text-sm">Storm: {storm.province}</span>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">Severity:</span>
                    <span
                      className="text-xs font-bold px-2 py-1 rounded"
                      style={{
                        backgroundColor: getStormColor(storm.severity),
                        color: 'white',
                      }}
                    >
                      {storm.severity.toUpperCase()}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">Wind Speed:</span>
                    <span className="text-xs font-semibold">{storm.windSpeed.toFixed(1)} km/h</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">Direction:</span>
                    <span className="text-xs font-semibold">
                      {getWindDirectionArrow(storm.direction)} {storm.direction.toFixed(0)}°
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">Movement:</span>
                    <span className="text-xs font-semibold">{storm.movementSpeed.toFixed(1)} km/h</span>
                  </div>
                </div>

                {storm.severity === 'critical' && (
                  <div className="mt-3 p-2 bg-red-50 border border-red-200 rounded">
                    <p className="text-xs font-bold text-red-700">⚠️ SEVERE STORM WARNING</p>
                    <p className="text-[10px] text-red-600">Seek shelter immediately</p>
                  </div>
                )}

                <div className="text-[10px] text-gray-400 mt-2">
                  Last updated: {new Date().toLocaleTimeString()}
                </div>
              </div>
            </Popup>
          </Circle>

          {/* Storm path prediction */}
          {storm.severity === 'critical' && (
            <Circle
              center={calculateStormPath(storm)[3]}
              radius={storm.windSpeed * 800}
              pathOptions={{
                color: getStormColor(storm.severity),
                fillColor: 'transparent',
                fillOpacity: 0,
                weight: 2,
                dashArray: '5, 10',
                className: 'animate-pulse',
              }}
            />
          )}
        </React.Fragment>
      ))}
    </>
  );
};

export default StormTrackingLayer;
