import React from 'react';
import { CircleMarker, Tooltip } from 'react-leaflet';

const LiveWeatherLayer = ({ weatherData, satelliteData, animationFrame }) => {
  if (!weatherData && !satelliteData) return null;

  const generateWeatherPoints = (data) => {
    const points = [];
    
    if (data?.rainfall) {
      Object.entries(data.rainfall).forEach(([province, rainData]) => {
        if (rainData.intensity > 10) {
          points.push({
            type: 'rain',
            coordinates: [-1.9441, 30.0619], // Default center, should use actual province coords
            intensity: rainData.intensity,
            probability: rainData.probability,
            province,
          });
        }
      });
    }

    if (data?.windSpeed) {
      Object.entries(data.windSpeed).forEach(([province, windData]) => {
        if (windData.speed > 20) {
          points.push({
            type: 'wind',
            coordinates: [-1.9441, 30.0619], // Default center
            speed: windData.speed,
            direction: windData.direction,
            province,
          });
        }
      });
    }

    if (data?.temperatureAnomalies) {
      data.temperatureAnomalies.forEach(anomaly => {
        points.push({
          type: 'temperature',
          coordinates: anomaly.coordinates,
          anomaly: anomaly.anomaly,
          severity: anomaly.severity,
          province: anomaly.province,
        });
      });
    }

    return points;
  };

  const getWeatherIcon = (type) => {
    const icons = {
      rain: '🌧️',
      wind: '💨',
      temperature: '🌡️',
    };
    return icons[type] || '🌤️';
  };

  const getWeatherColor = (point) => {
    if (point.type === 'rain') {
      if (point.intensity > 40) return '#3B82F6';
      if (point.intensity > 25) return '#60A5FA';
      return '#93C5FD';
    }
    if (point.type === 'wind') {
      if (point.speed > 35) return '#8B5CF6';
      if (point.speed > 25) return '#A78BFA';
      return '#C4B5FD';
    }
    if (point.type === 'temperature') {
      if (point.anomaly > 4) return '#EF4444';
      if (point.anomaly > 2) return '#F59E0B';
      if (point.anomaly < -2) return '#3B82F6';
      return '#10B981';
    }
    return '#6B7280';
  };

  const getWeatherOpacity = (point) => {
    if (point.type === 'rain') {
      return Math.min(0.7, 0.2 + (point.intensity / 50) * 0.5);
    }
    if (point.type === 'wind') {
      return Math.min(0.6, 0.2 + (point.speed / 40) * 0.4);
    }
    if (point.type === 'temperature') {
      return Math.min(0.6, 0.2 + (Math.abs(point.anomaly) / 5) * 0.4);
    }
    return 0.3;
  };

  const getRadius = (point) => {
    if (point.type === 'rain') {
      return point.intensity * 500;
    }
    if (point.type === 'wind') {
      return point.speed * 400;
    }
    if (point.type === 'temperature') {
      return Math.abs(point.anomaly) * 8000;
    }
    return 15000;
  };

  const weatherPoints = generateWeatherPoints(satelliteData);

  return (
    <>
      {weatherPoints.map((point, index) => (
        <CircleMarker
          key={`weather-${index}`}
          center={point.coordinates}
          radius={getRadius(point) / 1000}
          pathOptions={{
            color: getWeatherColor(point),
            fillColor: getWeatherColor(point),
            fillOpacity: getWeatherOpacity(point),
            weight: 2,
            className: point.type === 'rain' ? 'animate-pulse' : '',
          }}
        >
          <Tooltip>
            <div className="min-w-[200px]">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">{getWeatherIcon(point.type)}</span>
                <span className="font-bold text-sm capitalize">{point.type}</span>
                {point.province && (
                  <span className="text-xs text-gray-500">- {point.province}</span>
                )}
              </div>

              {point.type === 'rain' && (
                <>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">Intensity:</span>
                    <span className="text-xs font-semibold">{point.intensity.toFixed(1)} mm/h</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">Probability:</span>
                    <span className="text-xs font-semibold">{point.probability.toFixed(0)}%</span>
                  </div>
                </>
              )}

              {point.type === 'wind' && (
                <>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">Speed:</span>
                    <span className="text-xs font-semibold">{point.speed.toFixed(1)} km/h</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">Direction:</span>
                    <span className="text-xs font-semibold">{point.direction.toFixed(0)}°</span>
                  </div>
                </>
              )}

              {point.type === 'temperature' && (
                <>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">Anomaly:</span>
                    <span className="text-xs font-semibold">
                      {point.anomaly > 0 ? '+' : ''}{point.anomaly.toFixed(1)}°C
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">Severity:</span>
                    <span className="text-xs font-semibold capitalize">{point.severity}</span>
                  </div>
                </>
              )}

              <div className="text-[10px] text-gray-400 mt-2">
                Live data
              </div>
            </div>
          </Tooltip>
        </CircleMarker>
      ))}
    </>
  );
};

export default LiveWeatherLayer;
