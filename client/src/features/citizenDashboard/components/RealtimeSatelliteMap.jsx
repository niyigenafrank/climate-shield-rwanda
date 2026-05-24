import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, CircleMarker, Polyline, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useDashboard } from '../context/DashboardContext';

// Simple SVG icons to replace lucide-react
const ZoomIn = ({ className }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    <line x1="11" y1="8" x2="11" y2="14"></line>
    <line x1="8" y1="11" x2="14" y2="11"></line>
  </svg>
);

const ZoomOut = ({ className }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    <line x1="8" y1="11" x2="14" y2="11"></line>
  </svg>
);

const Maximize = ({ className }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
  </svg>
);

const Navigation = ({ className }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
  </svg>
);

const Layers = ({ className }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
    <polyline points="2 17 12 22 22 17"></polyline>
    <polyline points="2 12 12 17 22 12"></polyline>
  </svg>
);

const HomeIcon = ({ className }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
    <polyline points="9 22 9 12 15 12 15 22"></polyline>
  </svg>
);

const RefreshCw = ({ className }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 4 23 10 17 10"></polyline>
    <polyline points="1 20 1 14 7 14"></polyline>
    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
  </svg>
);

// Fix for default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const MapView = ({ center, zoom }) => {
  const map = useMap();
  useEffect(() => {
    if (center && zoom) {
      map.setView(center, zoom, { animate: true, duration: 1 });
    }
  }, [center, zoom, map]);
  return null;
};

const MapControls = ({ onZoomIn, onZoomOut, onFullscreen, onRecenter, onToggleLayers, isFullscreen, mapLayers }) => {
  return (
    <div className="absolute bottom-4 right-4 z-[1000] flex flex-col gap-2">
      <button
        onClick={onZoomIn}
        className="w-12 h-12 rounded-xl bg-slate-900/95 backdrop-blur-xl border border-slate-700/50 hover:border-emerald-500/50 flex items-center justify-center text-white transition-all hover:shadow-lg hover:shadow-emerald-500/20 group"
        title="Zoom In"
      >
        <ZoomIn className="w-5 h-5 group-hover:scale-110 transition-transform" />
      </button>
      <button
        onClick={onZoomOut}
        className="w-12 h-12 rounded-xl bg-slate-900/95 backdrop-blur-xl border border-slate-700/50 hover:border-emerald-500/50 flex items-center justify-center text-white transition-all hover:shadow-lg hover:shadow-emerald-500/20 group"
        title="Zoom Out"
      >
        <ZoomOut className="w-5 h-5 group-hover:scale-110 transition-transform" />
      </button>
      <button
        onClick={onRecenter}
        className="w-12 h-12 rounded-xl bg-slate-900/95 backdrop-blur-xl border border-slate-700/50 hover:border-emerald-500/50 flex items-center justify-center text-white transition-all hover:shadow-lg hover:shadow-emerald-500/20 group"
        title="Recenter"
      >
        <Navigation className="w-5 h-5 group-hover:scale-110 transition-transform" />
      </button>
      <button
        onClick={onToggleLayers}
        className={`w-12 h-12 rounded-xl bg-slate-900/95 backdrop-blur-xl border flex items-center justify-center text-white transition-all hover:shadow-lg group ${
          mapLayers && Object.values(mapLayers).some(v => v) ? 'border-emerald-500/50 hover:shadow-emerald-500/20' : 'border-slate-700/50 hover:border-emerald-500/50'
        }`}
        title="Toggle Layers"
      >
        <Layers className="w-5 h-5 group-hover:scale-110 transition-transform" />
      </button>
      <button
        onClick={onFullscreen}
        className="w-12 h-12 rounded-xl bg-slate-900/95 backdrop-blur-xl border border-slate-700/50 hover:border-emerald-500/50 flex items-center justify-center text-white transition-all hover:shadow-lg hover:shadow-emerald-500/20 group"
        title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
      >
        {isFullscreen ? (
          <Maximize className="w-5 h-5 group-hover:scale-110 transition-transform" />
        ) : (
          <Maximize className="w-5 h-5 group-hover:scale-110 transition-transform" />
        )}
      </button>
    </div>
  );
};

const RealtimeSatelliteMap = ({ lang }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mapCenter, setMapCenter] = useState([-1.9441, 30.0619]);
  const [mapZoom, setMapZoom] = useState(10);
  const [activeLayers, setActiveLayers] = useState({
    flood: true,
    storm: true,
    landslide: true,
    shelters: true,
    routes: true,
  });

  // Simulated disaster data
  const floodZones = [
    { id: 1, coordinates: [-1.95, 30.05], radius: 5000, severity: 'high' },
    { id: 2, coordinates: [-1.93, 30.07], radius: 3000, severity: 'medium' },
    { id: 3, coordinates: [-1.96, 30.04], radius: 4000, severity: 'high' },
  ];

  const stormZones = [
    { id: 1, coordinates: [-1.94, 30.06], radius: 8000, severity: 'critical' },
  ];

  const landslideZones = [
    { id: 1, coordinates: [-1.92, 30.08], radius: 2000, severity: 'medium' },
  ];

  const shelters = [
    { id: 1, name: 'Kigali Convention Center', coordinates: [-1.9441, 30.0619], capacity: 5000, occupancy: 1200 },
    { id: 2, name: 'Amahoro Stadium', coordinates: [-1.9539, 30.0606], capacity: 25000, occupancy: 3500 },
  ];

  const evacuationRoutes = [
    {
      id: 1,
      path: [[-1.95, 30.05], [-1.94, 30.06], [-1.93, 30.07], [-1.92, 30.08]],
      color: '#10B981',
    },
  ];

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

  const handleZoomIn = () => setMapZoom((prev) => Math.min(prev + 1, 18));
  const handleZoomOut = () => setMapZoom((prev) => Math.max(prev - 1, 4));
  const handleFullscreen = () => setIsFullscreen(!isFullscreen);
  const resetView = () => {
    setMapCenter([-1.9441, 30.0619]);
    setMapZoom(10);
  };

  const toggleLayer = (layer) => {
    setActiveLayers((prev) => ({ ...prev, [layer]: !prev[layer] }));
  };

  return (
    <div className={`relative w-full h-full bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 transition-all duration-300 ${isFullscreen ? 'fixed inset-0 z-[9999]' : ''}`}>
      {/* Layer Controls */}
      <div className="absolute top-4 left-4 z-[1000] bg-slate-900/95 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-4 shadow-2xl">
        <div className="flex items-center gap-2 mb-3">
          <Layers className="w-5 h-5 text-emerald-400" />
          <span className="text-sm font-semibold text-white">Layers</span>
        </div>
        <div className="flex flex-col gap-2">
          {Object.entries(activeLayers).map(([key, value]) => (
            <button
              key={key}
              onClick={() => toggleLayer(key)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 ${
                value
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 shadow-lg shadow-emerald-500/20'
                  : 'bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:border-emerald-500/30 hover:bg-slate-700/50'
              }`}
            >
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Map Container */}
      <MapContainer
        center={mapCenter}
        zoom={mapZoom}
        style={{ height: '100%', width: '100%' }}
        className="z-0"
      >
        <MapView center={mapCenter} zoom={mapZoom} />
        
        {/* Dark Satellite-style Tile Layer */}
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          subdomains="abcd"
          maxZoom={20}
        />

        {/* Flood Zones */}
        {activeLayers.flood && floodZones.map((zone) => (
          <CircleMarker
            key={zone.id}
            center={zone.coordinates}
            radius={zone.radius / 1000}
            pathOptions={{
              color: getSeverityColor(zone.severity),
              fillColor: getSeverityColor(zone.severity),
              fillOpacity: getSeverityOpacity(zone.severity),
              weight: 3,
              className: 'animate-pulse',
            }}
          >
            <Popup>
              <div className="p-3">
                <h3 className="font-bold text-sm">Flood Zone</h3>
                <p className="text-xs text-gray-600">Severity: {zone.severity}</p>
              </div>
            </Popup>
          </CircleMarker>
        ))}

        {/* Storm Zones */}
        {activeLayers.storm && stormZones.map((zone) => (
          <CircleMarker
            key={zone.id}
            center={zone.coordinates}
            radius={zone.radius / 1000}
            pathOptions={{
              color: getSeverityColor(zone.severity),
              fillColor: getSeverityColor(zone.severity),
              fillOpacity: getSeverityOpacity(zone.severity),
              weight: 3,
              className: 'animate-pulse',
            }}
          >
            <Popup>
              <div className="p-3">
                <h3 className="font-bold text-sm">Storm Zone</h3>
                <p className="text-xs text-gray-600">Severity: {zone.severity}</p>
              </div>
            </Popup>
          </CircleMarker>
        ))}

        {/* Landslide Zones */}
        {activeLayers.landslide && landslideZones.map((zone) => (
          <CircleMarker
            key={zone.id}
            center={zone.coordinates}
            radius={zone.radius / 1000}
            pathOptions={{
              color: getSeverityColor(zone.severity),
              fillColor: getSeverityColor(zone.severity),
              fillOpacity: getSeverityOpacity(zone.severity),
              weight: 3,
            }}
          >
            <Popup>
              <div className="p-3">
                <h3 className="font-bold text-sm">Landslide Zone</h3>
                <p className="text-xs text-gray-600">Severity: {zone.severity}</p>
              </div>
            </Popup>
          </CircleMarker>
        ))}

        {/* Shelters */}
        {activeLayers.shelters && shelters.map((shelter) => (
          <CircleMarker
            key={shelter.id}
            center={shelter.coordinates}
            radius={8}
            pathOptions={{
              color: '#10B981',
              fillColor: '#10B981',
              fillOpacity: 0.8,
              weight: 3,
            }}
          >
            <Popup>
              <div className="p-3">
                <h3 className="font-bold text-sm">{shelter.name}</h3>
                <p className="text-xs text-gray-600">Capacity: {shelter.capacity}</p>
                <p className="text-xs text-gray-600">Occupancy: {shelter.occupancy}</p>
              </div>
            </Popup>
          </CircleMarker>
        ))}

        {/* Evacuation Routes */}
        {activeLayers.routes && evacuationRoutes.map((route) => (
          <Polyline
            key={route.id}
            positions={route.path}
            pathOptions={{
              color: route.color,
              weight: 4,
              opacity: 0.8,
              dashArray: '15, 10',
              className: 'animate-pulse',
            }}
          />
        ))}
      </MapContainer>

      {/* Map Controls */}
      <MapControls
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onFullscreen={handleFullscreen}
        onRecenter={resetView}
        isFullscreen={isFullscreen}
      />

      {/* Scanning Animation */}
      <div className="absolute inset-0 pointer-events-none z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 via-transparent to-transparent animate-scan"></div>
      </div>

      {/* Map Legend */}
      <div className="absolute bottom-4 left-4 z-[1000] bg-slate-900/95 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-4 shadow-2xl">
        <p className="text-xs font-semibold text-white mb-3">Map Legend</p>
        <div className="flex flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            <span className="text-[10px] text-slate-300">Safe</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <span className="text-[10px] text-slate-300">Moderate</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-500"></div>
            <span className="text-[10px] text-slate-300">High Risk</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <span className="text-[10px] text-slate-300">Extreme</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <span className="text-[10px] text-slate-300">Flood Zone</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-amber-700"></div>
            <span className="text-[10px] text-slate-300">Landslide Zone</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-400 border-2 border-white"></div>
            <span className="text-[10px] text-slate-300">Shelter</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse"></div>
            <span className="text-[10px] text-slate-300">You</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scan {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(100%);
          }
        }
        .animate-scan {
          animation: scan 3s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default RealtimeSatelliteMap;
