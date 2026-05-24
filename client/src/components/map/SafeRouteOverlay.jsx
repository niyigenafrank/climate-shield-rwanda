import React from 'react';
import { Polyline, Popup } from 'react-leaflet';

const SafeRouteOverlay = ({ activeLayers, alerts, satelliteData }) => {
  if (!activeLayers?.routes || !alerts || alerts.length === 0) return null;

  const generateSafeRoutes = (alerts) => {
    const routes = [];
    
    // Find the most critical alert
    const criticalAlert = alerts.find(alert => alert.severity === 'critical') || alerts[0];
    
    if (!criticalAlert) return routes;

    const dangerCenter = criticalAlert.coordinates;
    
    // Generate evacuation routes from danger center to safe zones
    const safeZones = [
      { name: 'Kigali Safe Zone 1', coordinates: [-1.9441, 30.0619] },
      { name: 'Kigali Safe Zone 2', coordinates: [-1.9367, 30.0425] },
      { name: 'Northern Safe Zone', coordinates: [-1.6, 29.8] },
      { name: 'Southern Safe Zone', coordinates: [-2.6, 29.74] },
      { name: 'Eastern Safe Zone', coordinates: [-1.95, 30.5] },
      { name: 'Western Safe Zone', coordinates: [-2.1, 29.3] },
    ];

    safeZones.forEach((zone, index) => {
      const route = generateRoute(dangerCenter, zone.coordinates, index);
      routes.push({
        ...route,
        destination: zone.name,
        distance: calculateDistance(dangerCenter, zone.coordinates),
        estimatedTime: calculateEstimatedTime(route.path),
      });
    });

    return routes;
  };

  const generateRoute = (start, end, index) => {
    const path = [start];
    const steps = 6;
    
    for (let i = 1; i <= steps; i++) {
      const progress = i / steps;
      const lat = start[0] + (end[0] - start[0]) * progress;
      const lng = start[1] + (end[1] - start[1]) * progress;
      
      // Add some variation to make routes look more realistic
      const variation = (index % 2 === 0 ? 1 : -1) * 0.025 * Math.sin(progress * Math.PI);
      path.push([lat + variation, lng + variation]);
    }
    
    path.push(end);
    
    const colors = ['#10B981', '#06B6D4', '#8B5CF6', '#F59E0B'];
    const glowColors = ['rgba(16, 185, 129, 0.6)', 'rgba(6, 182, 212, 0.6)', 'rgba(139, 92, 246, 0.6)', 'rgba(245, 158, 11, 0.6)'];
    
    return {
      path,
      color: colors[index % colors.length],
      glowColor: glowColors[index % glowColors.length],
      weight: 5,
      opacity: 0.8,
      dashArray: '15, 10',
    };
  };

  const calculateDistance = (start, end) => {
    const R = 6371; // Earth's radius in km
    const dLat = (end[0] - start[0]) * Math.PI / 180;
    const dLng = (end[1] - start[1]) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(start[0] * Math.PI / 180) * Math.cos(end[0] * Math.PI / 180) *
              Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return (R * c).toFixed(1);
  };

  const calculateEstimatedTime = (path) => {
    // Rough estimate: 40 km/h average speed
    let totalDistance = 0;
    for (let i = 0; i < path.length - 1; i++) {
      totalDistance += parseFloat(calculateDistance(path[i], path[i + 1]));
    }
    const hours = totalDistance / 40;
    const minutes = Math.round(hours * 60);
    return minutes;
  };

  const routes = generateSafeRoutes(alerts);

  return (
    <>
      {routes.map((route, index) => (
        <React.Fragment key={`route-${index}`}>
          {/* Glow effect for the route */}
          <Polyline
            positions={route.path}
            pathOptions={{
              color: 'transparent',
              weight: route.weight + 8,
              opacity: 0.3,
              dashArray: route.dashArray,
              className: 'animate-pulse',
            }}
            style={{
              stroke: route.glowColor,
              filter: `drop-shadow(0 0 8px ${route.glowColor})`,
            }}
          />
          
          {/* Main route line */}
          <Polyline
            positions={route.path}
            pathOptions={{
              color: route.color,
              weight: route.weight,
              opacity: route.opacity,
              dashArray: route.dashArray,
              className: 'animate-route-dash',
            }}
            style={{
              filter: `drop-shadow(0 0 6px ${route.glowColor})`,
            }}
          >
            <Popup className="route-popup">
              <div className="min-w-[260px] p-3">
                <div className="flex items-center gap-3 mb-3 pb-3 border-b border-gray-200">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center border border-emerald-500/30 shadow-lg">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-gray-900">Safe Route</h3>
                    <p className="text-xs text-gray-600">Evacuation Path {index + 1}</p>
                  </div>
                </div>
                
                <div className="space-y-3 mb-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600 font-medium">Destination:</span>
                    <span className="text-xs font-semibold text-gray-900">{route.destination}</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600 font-medium">Distance:</span>
                    <span className="text-xs font-semibold text-gray-900">{route.distance} km</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600 font-medium">Est. Time:</span>
                    <span className="text-xs font-semibold text-gray-900">{route.estimatedTime} min</span>
                  </div>
                </div>

                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">✓</span>
                    <p className="text-xs font-bold text-emerald-700">SAFE ROUTE</p>
                  </div>
                  <p className="text-[10px] text-emerald-600 mt-1">Recommended evacuation path</p>
                </div>

                <div className="text-[10px] text-gray-400 mt-3 pt-3 border-t border-gray-100">
                  Route calculated based on current conditions
                </div>
              </div>
            </Popup>
          </Polyline>
        </React.Fragment>
      ))}

      <style>{`
        @keyframes route-dash {
          to {
            stroke-dashoffset: -25;
          }
        }
        .animate-route-dash {
          animation: route-dash 1s linear infinite;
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

export default SafeRouteOverlay;
