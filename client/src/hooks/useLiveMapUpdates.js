import { useState, useEffect, useCallback, useRef } from 'react';

export const useLiveMapUpdates = (satelliteData, alerts, updateInterval = 3000) => {
  const [mapCenter, setMapCenter] = useState([-1.9441, 30.0619]);
  const [mapZoom, setMapZoom] = useState(8);
  const [activeLayers, setActiveLayers] = useState({
    flood: true,
    storm: true,
    landslide: true,
    heatmap: true,
    shelters: true,
    routes: false,
  });
  const [animationFrame, setAnimationFrame] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);
  const animationRef = useRef(null);

  const toggleLayer = useCallback((layerName) => {
    setActiveLayers(prev => ({
      ...prev,
      [layerName]: !prev[layerName],
    }));
  }, []);

  const zoomToDanger = useCallback(() => {
    if (alerts && alerts.length > 0) {
      const criticalAlert = alerts.find(alert => alert.severity === 'critical') || alerts[0];
      if (criticalAlert && criticalAlert.coordinates) {
        setMapCenter(criticalAlert.coordinates);
        setMapZoom(10);
      }
    }
  }, [alerts]);

  const resetView = useCallback(() => {
    setMapCenter([-1.9441, 30.0619]);
    setMapZoom(8);
  }, []);

  const animate = useCallback(() => {
    if (isAnimating) {
      setAnimationFrame(prev => prev + 1);
      animationRef.current = requestAnimationFrame(animate);
    }
  }, [isAnimating]);

  useEffect(() => {
    if (isAnimating) {
      animationRef.current = requestAnimationFrame(animate);
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isAnimating, animate]);

  useEffect(() => {
    if (satelliteData && satelliteData.stormSystems && satelliteData.stormSystems.length > 0) {
      const mostDangerousStorm = satelliteData.stormSystems
        .sort((a, b) => b.windSpeed - a.windSpeed)[0];
      
      if (mostDangerousStorm && mostDangerousStorm.severity === 'critical') {
        setMapCenter(mostDangerousStorm.coordinates);
        setMapZoom(9);
      }
    }
  }, [satelliteData]);

  return {
    mapCenter,
    setMapCenter,
    mapZoom,
    setMapZoom,
    activeLayers,
    toggleLayer,
    zoomToDanger,
    resetView,
    animationFrame,
    isAnimating,
    setIsAnimating,
  };
};

export default useLiveMapUpdates;
