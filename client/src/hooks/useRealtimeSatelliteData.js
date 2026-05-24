import { useState, useEffect, useCallback } from 'react';

const PROVINCE_COORDS = {
  "Kigali City": [-1.9441, 30.0619],
  "Northern Province": [-1.6, 29.8],
  "Southern Province": [-2.6, 29.74],
  "Eastern Province": [-1.95, 30.5],
  "Western Province": [-2.1, 29.3],
};

const generateRandomValue = (min, max) => Math.random() * (max - min) + min;

const generateSatelliteData = () => {
  const provinces = Object.keys(PROVINCE_COORDS);
  const data = {
    timestamp: new Date().toISOString(),
    rainfall: {},
    stormSystems: [],
    floodZones: [],
    landslideRisks: [],
    temperatureAnomalies: [],
    airQuality: {},
    windSpeed: {},
    disasterSeverity: {},
  };

  provinces.forEach(province => {
    const baseRainfall = generateRandomValue(0, 50);
    data.rainfall[province] = {
      intensity: baseRainfall,
      trend: generateRandomValue(-5, 5),
      probability: Math.min(100, (baseRainfall / 50) * 100),
    };

    data.windSpeed[province] = {
      speed: generateRandomValue(5, 40),
      direction: generateRandomValue(0, 360),
    };

    data.airQuality[province] = {
      aqi: Math.floor(generateRandomValue(20, 150)),
      pm25: generateRandomValue(5, 50),
    };

    const riskScore = calculateRiskScore(data.rainfall[province], data.windSpeed[province]);
    data.disasterSeverity[province] = riskScore;

    if (baseRainfall > 30) {
      data.floodZones.push({
        province,
        coordinates: PROVINCE_COORDS[province],
        severity: baseRainfall > 40 ? 'critical' : 'high',
        radius: generateRandomValue(15000, 35000),
        affectedArea: generateRandomValue(10, 50),
      });
    }

    if (data.windSpeed[province].speed > 25) {
      data.stormSystems.push({
        province,
        coordinates: PROVINCE_COORDS[province],
        severity: data.windSpeed[province].speed > 35 ? 'critical' : 'high',
        windSpeed: data.windSpeed[province].speed,
        direction: data.windSpeed[province].direction,
        movementSpeed: generateRandomValue(10, 30),
      });
    }

    if (baseRainfall > 20 && data.windSpeed[province].speed > 15) {
      data.landslideRisks.push({
        province,
        coordinates: PROVINCE_COORDS[province],
        severity: baseRainfall > 35 ? 'critical' : 'high',
        probability: generateRandomValue(40, 90),
      });
    }

    const tempAnomaly = generateRandomValue(-3, 5);
    if (Math.abs(tempAnomaly) > 2) {
      data.temperatureAnomalies.push({
        province,
        coordinates: PROVINCE_COORDS[province],
        anomaly: tempAnomaly,
        severity: Math.abs(tempAnomaly) > 4 ? 'critical' : 'high',
      });
    }
  });

  return data;
};

const calculateRiskScore = (rainfall, wind) => {
  const rainRisk = (rainfall.intensity / 50) * 40;
  const windRisk = (wind.speed / 40) * 30;
  const totalRisk = rainRisk + windRisk + generateRandomValue(0, 30);
  
  if (totalRisk < 30) return 'low';
  if (totalRisk < 50) return 'medium';
  if (totalRisk < 70) return 'high';
  return 'critical';
};

export const useRealtimeSatelliteData = (updateInterval = 5000) => {
  const [satelliteData, setSatelliteData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);

  const updateData = useCallback(() => {
    try {
      const newData = generateSatelliteData();
      setSatelliteData(newData);
      setLastUpdate(new Date());
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => {
    updateData();
    setIsLoading(false);

    const interval = setInterval(updateData, updateInterval);

    return () => clearInterval(interval);
  }, [updateInterval, updateData]);

  const refreshNow = useCallback(() => {
    updateData();
  }, [updateData]);

  return {
    satelliteData,
    isLoading,
    error,
    lastUpdate,
    refreshNow,
  };
};

export default useRealtimeSatelliteData;
