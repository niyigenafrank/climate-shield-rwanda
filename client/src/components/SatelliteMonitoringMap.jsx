import React, { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, useMap, ZoomControl } from 'react-leaflet';
import { useLanguage } from '../context/LanguageContext';
import { useRealtimeSatelliteData } from '../hooks/useRealtimeSatelliteData';
import { useDisasterAlerts } from '../hooks/useDisasterAlerts';
import { useLiveMapUpdates } from '../hooks/useLiveMapUpdates';
import DisasterOverlayLayer from './map/DisasterOverlayLayer';
import FloodZoneLayer from './map/FloodZoneLayer';
import StormTrackingLayer from './map/StormTrackingLayer';
import HeatmapLayer from './map/HeatmapLayer';
import ShelterMarkers from './map/ShelterMarkers';
import EmergencyAlertPopup from './map/EmergencyAlertPopup';
import SafeRouteOverlay from './map/SafeRouteOverlay';
import LiveWeatherLayer from './map/LiveWeatherLayer';

const MapUpdater = ({ center, zoom }) => {
  const map = useMap();
  
  useEffect(() => {
    if (center && zoom) {
      map.setView(center, zoom, { animate: true, duration: 1 });
    }
  }, [center, zoom, map]);
  
  return null;
};

const MapControls = ({ onZoomIn, onZoomOut, onFullscreen, onRecenter, isFullscreen }) => {
  return (
    <div className="absolute bottom-4 sm:bottom-6 right-3 sm:right-4 z-[1000] flex flex-col gap-1.5 sm:gap-2">
      <button
        onClick={onZoomIn}
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gray-900/90 backdrop-blur-xl border border-gray-700/50 hover:border-emerald-500/50 flex items-center justify-center text-white transition-all hover:shadow-lg hover:shadow-emerald-500/20 group"
        title="Zoom In"
      >
        <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      </button>
      <button
        onClick={onZoomOut}
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gray-900/90 backdrop-blur-xl border border-gray-700/50 hover:border-emerald-500/50 flex items-center justify-center text-white transition-all hover:shadow-lg hover:shadow-emerald-500/20 group"
        title="Zoom Out"
      >
        <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
        </svg>
      </button>
      <button
        onClick={onRecenter}
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gray-900/90 backdrop-blur-xl border border-gray-700/50 hover:border-emerald-500/50 flex items-center justify-center text-white transition-all hover:shadow-lg hover:shadow-emerald-500/20 group"
        title="Recenter"
      >
        <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </button>
      <button
        onClick={onFullscreen}
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gray-900/90 backdrop-blur-xl border border-gray-700/50 hover:border-emerald-500/50 flex items-center justify-center text-white transition-all hover:shadow-lg hover:shadow-emerald-500/20 group"
        title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
      >
        {isFullscreen ? (
          <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
          </svg>
        )}
      </button>
    </div>
  );
};

const SatelliteMonitoringMap = () => {
  const { lang } = useLanguage();
  const isRw = lang === 'KIN';
  
  const { satelliteData, isLoading, error, lastUpdate, refreshNow } = useRealtimeSatelliteData(5000);
  const { alerts, criticalAlerts, dismissAlert, clearAllAlerts, alertCount, criticalCount } = useDisasterAlerts(satelliteData);
  const { mapCenter, setMapCenter, mapZoom, setMapZoom, activeLayers, toggleLayer, zoomToDanger, resetView, animationFrame, isAnimating, setIsAnimating } = useLiveMapUpdates(satelliteData, alerts);
  
  const mapRef = useRef(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showLegend, setShowLegend] = useState(true);

  const handleAlertAction = (alert) => {
    zoomToDanger();
  };

  const handleDismissAlert = (alertId) => {
    dismissAlert(alertId);
  };

  const handleZoomIn = () => {
    if (mapRef.current) {
      const map = mapRef.current;
      map.setZoom(map.getZoom() + 1);
    }
  };

  const handleZoomOut = () => {
    if (mapRef.current) {
      const map = mapRef.current;
      map.setZoom(map.getZoom() - 1);
    }
  };

  const handleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  if (isLoading && !satelliteData) {
    return (
      <div className="flex items-center justify-center h-full bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900">
        <div className="text-center">
          <div className="relative">
            <div className="animate-spin rounded-full h-20 w-20 border-4 border-emerald-500/20 border-t-emerald-500 mx-auto mb-4 shadow-lg shadow-emerald-500/30"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl">🛰️</span>
            </div>
          </div>
          <p className="text-gray-300 font-medium">{isRw ? 'Gukura ikoranabuhanga...' : 'Initializing satellite systems...'}</p>
          <p className="text-gray-500 text-sm mt-2">Connecting to satellite network...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 transition-all duration-300 ${isFullscreen ? 'fixed inset-0 z-[9999]' : ''}`}>
      {/* Header */}
      <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 z-[1000] bg-gray-900/95 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-3 sm:p-4 shadow-2xl shadow-black/50">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="relative">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center border border-emerald-500/30 shadow-lg shadow-emerald-500/20">
                <span className="text-2xl sm:text-3xl">🛰️</span>
              </div>
              {satelliteData && (
                <div className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-emerald-500 rounded-full border-2 border-gray-900 animate-pulse shadow-lg shadow-emerald-500/50"></div>
              )}
            </div>
            <div>
              <h2 className="text-sm sm:text-lg font-bold text-white tracking-tight">
                {isRw ? 'Ikoranabuhanga rya Satelite' : 'Satellite Monitoring System'}
              </h2>
              <p className="text-[10px] sm:text-xs text-gray-400">
                {isRw ? 'Gukura ibyabaye vuba' : 'Real-time disaster detection'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-2 px-2 sm:px-3 py-1.5 rounded-lg bg-gray-800/50 border border-gray-700/50">
              <span className={`w-2 h-2 rounded-full ${satelliteData ? 'bg-emerald-500 animate-pulse shadow-lg shadow-emerald-500/50' : 'bg-red-500'}`}></span>
              <span className="text-[10px] sm:text-xs font-medium text-gray-300">
                {satelliteData ? (isRw ? 'Ikora' : 'Live') : (isRw ? 'Ota' : 'Offline')}
              </span>
            </div>
            
            {lastUpdate && (
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-800/50 border border-gray-700/50">
                <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-xs text-gray-300">
                  {new Date(lastUpdate).toLocaleTimeString()}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Layer Controls */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-gray-700/50">
          <button
            onClick={() => toggleLayer('flood')}
            className={`px-2 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[10px] sm:text-xs font-semibold transition-all duration-300 ${
              activeLayers.flood
                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/50 shadow-lg shadow-blue-500/20'
                : 'bg-gray-800/50 text-gray-400 border border-gray-700/50 hover:border-blue-500/30 hover:bg-gray-700/50'
            }`}
          >
            <span className="mr-1">🌊</span> {isRw ? 'Imwuzure' : 'Flood'}
          </button>
          <button
            onClick={() => toggleLayer('storm')}
            className={`px-2 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[10px] sm:text-xs font-semibold transition-all duration-300 ${
              activeLayers.storm
                ? 'bg-purple-500/20 text-purple-400 border border-purple-500/50 shadow-lg shadow-purple-500/20'
                : 'bg-gray-800/50 text-gray-400 border border-gray-700/50 hover:border-purple-500/30 hover:bg-gray-700/50'
            }`}
          >
            <span className="mr-1">🌀</span> {isRw ? 'Impuruza' : 'Storm'}
          </button>
          <button
            onClick={() => toggleLayer('landslide')}
            className={`px-2 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[10px] sm:text-xs font-semibold transition-all duration-300 ${
              activeLayers.landslide
                ? 'bg-orange-500/20 text-orange-400 border border-orange-500/50 shadow-lg shadow-orange-500/20'
                : 'bg-gray-800/50 text-gray-400 border border-gray-700/50 hover:border-orange-500/30 hover:bg-gray-700/50'
            }`}
          >
            <span className="mr-1">⛰️</span> {isRw ? 'Imisozi' : 'Landslide'}
          </button>
          <button
            onClick={() => toggleLayer('heatmap')}
            className={`px-2 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[10px] sm:text-xs font-semibold transition-all duration-300 ${
              activeLayers.heatmap
                ? 'bg-red-500/20 text-red-400 border border-red-500/50 shadow-lg shadow-red-500/20'
                : 'bg-gray-800/50 text-gray-400 border border-gray-700/50 hover:border-red-500/30 hover:bg-gray-700/50'
            }`}
          >
            <span className="mr-1">🔥</span> {isRw ? 'Ubushyuhe' : 'Heatmap'}
          </button>
          <button
            onClick={() => toggleLayer('shelters')}
            className={`px-2 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[10px] sm:text-xs font-semibold transition-all duration-300 ${
              activeLayers.shelters
                ? 'bg-green-500/20 text-green-400 border border-green-500/50 shadow-lg shadow-green-500/20'
                : 'bg-gray-800/50 text-gray-400 border border-gray-700/50 hover:border-green-500/30 hover:bg-gray-700/50'
            }`}
          >
            <span className="mr-1">🏠</span> {isRw ? 'Ubuhungiro' : 'Shelters'}
          </button>
          <button
            onClick={() => toggleLayer('routes')}
            className={`px-2 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[10px] sm:text-xs font-semibold transition-all duration-300 ${
              activeLayers.routes
                ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50 shadow-lg shadow-cyan-500/20'
                : 'bg-gray-800/50 text-gray-400 border border-gray-700/50 hover:border-cyan-500/30 hover:bg-gray-700/50'
            }`}
          >
            <span className="mr-1">🛣️</span> {isRw ? 'Inzira' : 'Routes'}
          </button>
        </div>
      </div>

      {/* Alert Stats */}
      <div className="absolute top-28 sm:top-36 left-3 sm:left-4 z-[1000] bg-gray-900/95 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-2.5 sm:p-4 shadow-2xl shadow-black/50">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-white drop-shadow-lg">{alertCount}</div>
            <div className="text-[9px] sm:text-[10px] text-gray-400 font-medium uppercase tracking-wider">{isRw ? 'Ibura' : 'Alerts'}</div>
          </div>
          <div className="w-px h-8 sm:h-10 bg-gradient-to-b from-gray-700 to-transparent"></div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-red-500 drop-shadow-lg shadow-red-500/50">{criticalCount}</div>
            <div className="text-[9px] sm:text-[10px] text-gray-400 font-medium uppercase tracking-wider">{isRw ? 'Mbi' : 'Critical'}</div>
          </div>
        </div>
      </div>

      {/* Quick Action Controls */}
      <div className="absolute bottom-4 sm:bottom-6 left-3 sm:left-4 z-[1000] flex flex-col gap-1.5 sm:gap-2">
        <button
          onClick={zoomToDanger}
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 flex items-center justify-center text-red-400 transition-all hover:shadow-lg hover:shadow-red-500/30 group"
          title={isRw ? 'Kugera aho hafi' : 'Zoom to danger'}
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </button>
        <button
          onClick={resetView}
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gray-900/90 backdrop-blur-xl hover:bg-gray-800 border border-gray-700/50 flex items-center justify-center text-gray-400 transition-all hover:shadow-lg hover:shadow-emerald-500/20 group"
          title={isRw ? 'Subira ugaruka' : 'Reset view'}
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
        <button
          onClick={refreshNow}
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/50 flex items-center justify-center text-emerald-400 transition-all hover:shadow-lg hover:shadow-emerald-500/30 group"
          title={isRw ? 'Kuvugurura' : 'Refresh'}
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
        <button
          onClick={() => setIsAnimating(!isAnimating)}
          className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl border flex items-center justify-center transition-all hover:shadow-lg group ${
            isAnimating
              ? 'bg-blue-500/20 hover:bg-blue-500/30 border-blue-500/50 text-blue-400 shadow-lg shadow-blue-500/20'
              : 'bg-gray-900/90 backdrop-blur-xl hover:bg-gray-800 border-gray-700/50 text-gray-400'
          }`}
          title={isRw ? 'Gukora' : 'Animation'}
        >
          {isAnimating ? (
            <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ) : (
            <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )}
        </button>
      </div>

      {/* Map Controls */}
      <MapControls
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onFullscreen={handleFullscreen}
        onRecenter={resetView}
        isFullscreen={isFullscreen}
      />

      {/* Emergency Alert Popup */}
      {criticalAlerts.length > 0 && (
        <EmergencyAlertPopup
          criticalAlerts={criticalAlerts}
          onDismiss={handleDismissAlert}
          onAction={handleAlertAction}
        />
      )}

      {/* Map */}
      <MapContainer
        ref={mapRef}
        center={mapCenter}
        zoom={mapZoom}
        className="w-full h-full"
        zoomControl={false}
        style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)' }}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          opacity={0.9}
        />
        <ZoomControl position="topright" className="hidden" />
        
        <MapUpdater center={mapCenter} zoom={mapZoom} />
        
        {satelliteData && (
          <>
            <DisasterOverlayLayer
              satelliteData={satelliteData}
              alerts={alerts}
              animationFrame={animationFrame}
            />
            
            {activeLayers.flood && satelliteData.floodZones && (
              <FloodZoneLayer
                floodZones={satelliteData.floodZones}
                animationFrame={animationFrame}
              />
            )}
            
            {activeLayers.storm && satelliteData.stormSystems && (
              <StormTrackingLayer
                stormSystems={satelliteData.stormSystems}
                animationFrame={animationFrame}
              />
            )}
            
            {activeLayers.heatmap && (
              <HeatmapLayer
                temperatureAnomalies={satelliteData.temperatureAnomalies}
                satelliteData={satelliteData}
                animationFrame={animationFrame}
              />
            )}
            
            {activeLayers.shelters && (
              <ShelterMarkers
                activeLayers={activeLayers}
                alerts={alerts}
              />
            )}
            
            {activeLayers.routes && (
              <SafeRouteOverlay
                activeLayers={activeLayers}
                alerts={alerts}
                satelliteData={satelliteData}
              />
            )}
            
            <LiveWeatherLayer
              weatherData={null}
              satelliteData={satelliteData}
              animationFrame={animationFrame}
            />
          </>
        )}
      </MapContainer>

      {/* Scanning Effect */}
      {isAnimating && (
        <div className="absolute inset-0 pointer-events-none z-[1] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/8 to-transparent animate-scan"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/5 to-transparent animate-scan-horizontal" style={{ animationDelay: '1.5s' }}></div>
        </div>
      )}

      <style>{`
        @keyframes scan {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(100%);
          }
        }
        @keyframes scan-horizontal {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-scan {
          animation: scan 3s linear infinite;
        }
        .animate-scan-horizontal {
          animation: scan-horizontal 4s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default SatelliteMonitoringMap;
