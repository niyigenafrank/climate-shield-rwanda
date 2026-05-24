import { useState, useEffect, useCallback } from 'react';

const ALERT_TYPES = {
  FLOOD: 'flood',
  STORM: 'storm',
  LANDSLIDE: 'landslide',
  HEATWAVE: 'heatwave',
  EARTHQUAKE: 'earthquake',
  WILDFIRE: 'wildfire',
};

const ALERT_SEVERITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical',
};

const generateAlert = (satelliteData) => {
  if (!satelliteData) return null;

  const alerts = [];
  const { floodZones, stormSystems, landslideRisks, temperatureAnomalies } = satelliteData;

  floodZones.forEach(zone => {
    alerts.push({
      id: `flood-${Date.now()}-${Math.random()}`,
      type: ALERT_TYPES.FLOOD,
      severity: zone.severity,
      province: zone.province,
      coordinates: zone.coordinates,
      title: `Flood Warning: ${zone.province}`,
      message: `Heavy rainfall detected. Water levels rising. Affected area: ${zone.affectedArea.toFixed(1)} km²`,
      recommendation: zone.severity === 'critical' 
        ? 'Evacuate immediately to higher ground'
        : 'Monitor water levels and prepare for possible evacuation',
      timestamp: new Date().toISOString(),
      radius: zone.radius,
    });
  });

  stormSystems.forEach(storm => {
    alerts.push({
      id: `storm-${Date.now()}-${Math.random()}`,
      type: ALERT_TYPES.STORM,
      severity: storm.severity,
      province: storm.province,
      coordinates: storm.coordinates,
      title: `Storm Alert: ${storm.province}`,
      message: `Severe storm detected. Wind speed: ${storm.windSpeed.toFixed(1)} km/h. Direction: ${storm.direction.toFixed(0)}°`,
      recommendation: storm.severity === 'critical'
        ? 'Seek shelter immediately. Stay away from windows'
        : 'Secure loose items and stay indoors',
      timestamp: new Date().toISOString(),
      windSpeed: storm.windSpeed,
      direction: storm.direction,
    });
  });

  landslideRisks.forEach(risk => {
    alerts.push({
      id: `landslide-${Date.now()}-${Math.random()}`,
      type: ALERT_TYPES.LANDSLIDE,
      severity: risk.severity,
      province: risk.province,
      coordinates: risk.coordinates,
      title: `Landslide Risk: ${risk.province}`,
      message: `High landslide probability detected: ${risk.probability.toFixed(0)}%`,
      recommendation: risk.severity === 'critical'
        ? 'Evacuate from steep slopes and valleys immediately'
        : 'Avoid steep areas and monitor for ground movement',
      timestamp: new Date().toISOString(),
      probability: risk.probability,
    });
  });

  temperatureAnomalies.forEach(anomaly => {
    const type = anomaly.anomaly > 0 ? ALERT_TYPES.HEATWAVE : 'cold';
    alerts.push({
      id: `temp-${Date.now()}-${Math.random()}`,
      type,
      severity: anomaly.severity,
      province: anomaly.province,
      coordinates: anomaly.coordinates,
      title: `${anomaly.anomaly > 0 ? 'Heatwave' : 'Cold Wave'}: ${anomaly.province}`,
      message: `Temperature anomaly: ${anomaly.anomaly > 0 ? '+' : ''}${anomaly.anomaly.toFixed(1)}°C above normal`,
      recommendation: anomaly.anomaly > 0
        ? 'Stay hydrated, avoid outdoor activities, check on elderly'
        : 'Dress warmly, protect exposed skin, check heating systems',
      timestamp: new Date().toISOString(),
      anomaly: anomaly.anomaly,
    });
  });

  return alerts;
};

export const useDisasterAlerts = (satelliteData) => {
  const [alerts, setAlerts] = useState([]);
  const [criticalAlerts, setCriticalAlerts] = useState([]);
  const [alertHistory, setAlertHistory] = useState([]);
  const [dismissedAlerts, setDismissedAlerts] = useState(new Set());

  const dismissAlert = useCallback((alertId) => {
    setDismissedAlerts(prev => new Set([...prev, alertId]));
    setAlerts(prev => prev.filter(alert => alert.id !== alertId));
  }, []);

  const clearAllAlerts = useCallback(() => {
    setAlerts([]);
    setCriticalAlerts([]);
  }, []);

  useEffect(() => {
    if (satelliteData) {
      const newAlerts = generateAlert(satelliteData);
      const filteredAlerts = newAlerts.filter(alert => !dismissedAlerts.has(alert.id));
      
      setAlerts(filteredAlerts);
      setCriticalAlerts(filteredAlerts.filter(alert => alert.severity === ALERT_SEVERITY.CRITICAL));
      
      setAlertHistory(prev => [
        ...newAlerts,
        ...prev
      ].slice(0, 100)); // Keep last 100 alerts
    }
  }, [satelliteData, dismissedAlerts]);

  return {
    alerts,
    criticalAlerts,
    alertHistory,
    dismissAlert,
    clearAllAlerts,
    alertCount: alerts.length,
    criticalCount: criticalAlerts.length,
  };
};

export default useDisasterAlerts;
