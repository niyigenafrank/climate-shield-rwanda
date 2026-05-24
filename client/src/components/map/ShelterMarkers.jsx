import React from 'react';
import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

const SHELTERS = [
  {
    id: 1,
    name: 'Kigali Convention Center',
    coordinates: [-1.9441, 30.0619],
    capacity: 5000,
    currentOccupancy: 1200,
    type: 'convention',
    status: 'open',
    facilities: ['medical', 'food', 'water', 'communication'],
  },
  {
    id: 2,
    name: 'Amahoro National Stadium',
    coordinates: [-1.9539, 30.0606],
    capacity: 25000,
    currentOccupancy: 3500,
    type: 'stadium',
    status: 'open',
    facilities: ['medical', 'food', 'water', 'communication', 'shelter'],
  },
  {
    id: 3,
    name: 'Rwanda Revenue Authority HQ',
    coordinates: [-1.9367, 30.0425],
    capacity: 2000,
    currentOccupancy: 450,
    type: 'government',
    status: 'open',
    facilities: ['medical', 'food', 'water'],
  },
  {
    id: 4,
    name: 'Kigali City Tower',
    coordinates: [-1.9488, 30.0586],
    capacity: 1500,
    currentOccupancy: 890,
    type: 'commercial',
    status: 'open',
    facilities: ['medical', 'food', 'water', 'communication'],
  },
  {
    id: 5,
    name: 'Nyamata Hospital',
    coordinates: [-2.0833, 30.1333],
    capacity: 800,
    currentOccupancy: 320,
    type: 'medical',
    status: 'open',
    facilities: ['medical', 'food', 'water', 'communication'],
  },
  {
    id: 6,
    name: 'Rulindo Health Center',
    coordinates: [-1.6833, 29.9167],
    capacity: 500,
    currentOccupancy: 180,
    type: 'medical',
    status: 'open',
    facilities: ['medical', 'food', 'water'],
  },
];

const ShelterMarkers = ({ activeLayers, alerts }) => {
  if (!activeLayers?.shelters) return null;

  const createShelterIcon = (shelter) => {
    const occupancyRate = shelter.currentOccupancy / shelter.capacity;
    const color = occupancyRate > 0.8 ? '#EF4444' : occupancyRate > 0.5 ? '#F59E0B' : '#10B981';
    const glowColor = occupancyRate > 0.8 ? 'rgba(239, 68, 68, 0.6)' : occupancyRate > 0.5 ? 'rgba(245, 158, 11, 0.6)' : 'rgba(16, 185, 129, 0.6)';
    
    return L.divIcon({
      className: 'custom-shelter-icon',
      html: `
        <div class="shelter-marker-container">
          <div class="shelter-glow" style="background: ${glowColor}; box-shadow: 0 0 20px ${glowColor};"></div>
          <div class="shelter-icon" style="background: ${color}; border: 3px solid white; box-shadow: 0 0 15px ${glowColor};">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              <polyline points="9 22 9 12 15 12 15 22"></polyline>
            </svg>
          </div>
          <div class="shelter-pulse" style="border-color: ${color};"></div>
        </div>
      `,
      iconSize: [48, 48],
      iconAnchor: [24, 24],
    });
  };

  const getFacilityIcon = (facility) => {
    const icons = {
      medical: { icon: '🏥', color: '#EF4444' },
      food: { icon: '🍽️', color: '#F59E0B' },
      water: { icon: '💧', color: '#3B82F6' },
      communication: { icon: '📡', color: '#8B5CF6' },
      shelter: { icon: '🛏️', color: '#10B981' },
    };
    return icons[facility] || { icon: '✓', color: '#6B7280' };
  };

  const getOccupancyColor = (rate) => {
    if (rate > 0.8) return { bg: '#EF4444', text: '#FEF2F2', shadow: 'rgba(239, 68, 68, 0.5)' };
    if (rate > 0.5) return { bg: '#F59E0B', text: '#FFFBEB', shadow: 'rgba(245, 158, 11, 0.5)' };
    return { bg: '#10B981', text: '#ECFDF5', shadow: 'rgba(16, 185, 129, 0.5)' };
  };

  const getShelterStatusColor = (status) => {
    return status === 'open' ? { bg: '#10B981', shadow: 'rgba(16, 185, 129, 0.5)' } : { bg: '#EF4444', shadow: 'rgba(239, 68, 68, 0.5)' };
  };

  return (
    <>
      {SHELTERS.map((shelter) => (
        <Marker
          key={shelter.id}
          position={shelter.coordinates}
          icon={createShelterIcon(shelter)}
        >
          <Popup className="shelter-popup">
            <div className="min-w-[300px] p-3">
              <div className="flex items-center justify-between mb-3 pb-3 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center border border-emerald-500/30 shadow-lg">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                      <polyline points="9 22 9 12 15 12 15 22"></polyline>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-gray-900">{shelter.name}</h3>
                    <p className="text-xs text-gray-600 capitalize">{shelter.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`w-3 h-3 rounded-full ${getShelterStatusColor(shelter.status).bg} shadow-lg`}
                    style={{ boxShadow: `0 0 8px ${getShelterStatusColor(shelter.status).shadow}` }}
                  />
                </div>
              </div>

              <div className="space-y-3 mb-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-600 font-medium">Capacity:</span>
                  <span className="text-xs font-semibold text-gray-900">{shelter.capacity.toLocaleString()}</span>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs text-gray-600 font-medium">Occupancy:</span>
                    <span className="text-xs font-semibold text-gray-900">
                      {shelter.currentOccupancy.toLocaleString()} / {shelter.capacity.toLocaleString()}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                    <div
                      className="h-2.5 rounded-full transition-all duration-500"
                      style={{ 
                        width: `${(shelter.currentOccupancy / shelter.capacity) * 100}%`,
                        backgroundColor: getOccupancyColor(shelter.currentOccupancy / shelter.capacity).bg,
                        boxShadow: `0 0 10px ${getOccupancyColor(shelter.currentOccupancy / shelter.capacity).shadow}`
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-3">
                <div className="text-xs font-semibold text-gray-700 mb-2">Facilities:</div>
                <div className="flex flex-wrap gap-2">
                  {shelter.facilities.map((facility) => {
                    const fac = getFacilityIcon(facility);
                    return (
                      <div
                        key={facility}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-lg transition-transform hover:scale-110 cursor-pointer"
                        style={{ 
                          backgroundColor: fac.color + '20',
                          border: `1px solid ${fac.color}40`
                        }}
                        title={facility}
                      >
                        {fac.icon}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-gray-400 font-medium">Status:</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full text-white`} style={{ backgroundColor: getShelterStatusColor(shelter.status).bg }}>
                    {shelter.status.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}

      <style>{`
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.15);
            opacity: 0.7;
          }
        }
        @keyframes ripple {
          0% {
            transform: scale(1);
            opacity: 0.8;
          }
          100% {
            transform: scale(2);
            opacity: 0;
          }
        }
        .custom-shelter-icon {
          background: transparent !important;
          border: none !important;
        }
        .shelter-marker-container {
          position: relative;
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .shelter-glow {
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          animation: pulse 2s ease-in-out infinite;
        }
        .shelter-icon {
          position: relative;
          z-index: 2;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: pulse 2s ease-in-out infinite;
        }
        .shelter-pulse {
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          border: 2px solid;
          animation: ripple 2s ease-out infinite;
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

export default ShelterMarkers;
