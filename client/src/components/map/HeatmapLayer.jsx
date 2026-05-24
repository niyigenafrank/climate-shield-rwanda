import React from 'react';
import { CircleMarker, Tooltip } from 'react-leaflet';

const HeatmapLayer = ({ temperatureAnomalies, satelliteData, animationFrame }) => {
  if (!temperatureAnomalies && !satelliteData) return null;

  const getHeatColor = (value, type = 'temperature') => {
    if (type === 'temperature') {
      if (value < -2) return '#3B82F6'; // Blue for cold
      if (value < 0) return '#60A5FA'; // Light blue
      if (value < 2) return '#10B981'; // Green for normal
      if (value < 4) return '#F59E0B'; // Orange for warm
      return '#EF4444'; // Red for hot
    }
    if (type === 'risk') {
      if (value < 30) return '#10B981';
      if (value < 50) return '#F59E0B';
      if (value < 70) return '#EF4444';
      return '#DC2626';
    }
    return '#6B7280';
  };

  const getHeatOpacity = (value, type = 'temperature') => {
    if (type === 'temperature') {
      const absValue = Math.abs(value);
      return Math.min(0.7, 0.2 + (absValue / 5) * 0.5);
    }
    if (type === 'risk') {
      return Math.min(0.6, 0.2 + (value / 100) * 0.4);
    }
    return 0.3;
  };

  const generateHeatmapPoints = (data) => {
    const points = [];
    
    if (data?.temperatureAnomalies) {
      data.temperatureAnomalies.forEach(anomaly => {
        points.push({
          coordinates: anomaly.coordinates,
          value: anomaly.anomaly,
          type: 'temperature',
          radius: 20000,
        });
      });
    }

    if (data?.disasterSeverity) {
      Object.entries(data.disasterSeverity).forEach(([province, severity]) => {
        const severityValue = {
          low: 25,
          medium: 50,
          high: 75,
          critical: 100,
        }[severity] || 0;
        
        if (severityValue > 30) {
          points.push({
            coordinates: [-1.9441, 30.0619], // Default center, should use actual province coords
            value: severityValue,
            type: 'risk',
            radius: 30000,
            province,
          });
        }
      });
    }

    return points;
  };

  const heatmapPoints = generateHeatmapPoints({ temperatureAnomalies, ...satelliteData });

  return (
    <>
      {heatmapPoints.map((point, index) => (
        <CircleMarker
          key={`heatmap-${index}`}
          center={point.coordinates}
          radius={point.radius / 1000}
          pathOptions={{
            color: getHeatColor(point.value, point.type),
            fillColor: getHeatColor(point.value, point.type),
            fillOpacity: getHeatOpacity(point.value, point.type),
            weight: 1,
            className: 'transition-opacity duration-1000',
          }}
        >
          <Tooltip>
            <div className="min-w-[180px]">
              {point.type === 'temperature' ? (
                <>
                  <div className="font-bold text-sm mb-1">
                    Temperature Anomaly
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: getHeatColor(point.value, 'temperature') }}
                    />
                    <span className="text-xs">
                      {point.value > 0 ? '+' : ''}{point.value.toFixed(1)}°C
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <div className="font-bold text-sm mb-1">
                    Risk Level: {point.province}
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: getHeatColor(point.value, 'risk') }}
                    />
                    <span className="text-xs">
                      {point.value.toFixed(0)}% risk
                    </span>
                  </div>
                </>
              )}
            </div>
          </Tooltip>
        </CircleMarker>
      ))}
    </>
  );
};

export default HeatmapLayer;
