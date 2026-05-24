import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const DashboardContext = createContext();

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};

export const DashboardProvider = ({ children }) => {
  // SOS State
  const [sosActive, setSosActive] = useState(false);
  const [sosModalOpen, setSosModalOpen] = useState(false);
  const [sosCountdown, setSosCountdown] = useState(5);

  // User Status State
  const [userStatus, setUserStatus] = useState('SAFE');
  const [statusLastUpdate, setStatusLastUpdate] = useState(new Date());
  const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);

  // Activity Feed State
  const [activityFeed, setActivityFeed] = useState([
    {
      id: 1,
      type: 'alert',
      severity: 'high',
      message: 'Flood warning issued for Western Province',
      timestamp: new Date(Date.now() - 30 * 60000),
      icon: 'alert'
    },
    {
      id: 2,
      type: 'status',
      severity: 'info',
      message: 'You marked yourself as SAFE',
      timestamp: new Date(Date.now() - 2 * 60 * 60000),
      icon: 'check'
    },
    {
      id: 3,
      type: 'system',
      severity: 'low',
      message: 'Weather data synchronized',
      timestamp: new Date(Date.now() - 15 * 60000),
      icon: 'refresh'
    }
  ]);

  // Voice Assistant State
  const [voicePlaying, setVoicePlaying] = useState(false);
  const [voiceLanguage, setVoiceLanguage] = useState('en');

  // Metric Cards State (Real-time simulation)
  const [metrics, setMetrics] = useState({
    disasterRisk: { value: 87, trend: [82, 84, 85, 83, 87, 86, 87] },
    rainfall: { value: 128, unit: 'mm' },
    windSpeed: { value: 42, unit: 'km/h' },
    floodRisk: { value: 'High' },
    landslideRisk: { value: 'Moderate' },
    activeAlerts: { value: 12 }
  });

  // Map State
  const [mapZoom, setMapZoom] = useState(12);
  const [mapLayers, setMapLayers] = useState({
    extreme: true,
    flood: true,
    landslide: true,
    shelter: true
  });
  const [selectedRegion, setSelectedRegion] = useState(null);

  // Shelters State
  const [selectedShelter, setSelectedShelter] = useState(null);
  const [shelters] = useState([
    {
      id: 1,
      name: 'Kigali Central Shelter',
      location: 'Kigali City',
      distance: '2.3 km',
      capacity: { filled: 145, total: 200 },
      status: 'Open',
      coordinates: { lat: -1.9441, lng: 30.0619 }
    },
    {
      id: 2,
      name: 'Rubavu Emergency Center',
      location: 'Rubavu',
      distance: '8.7 km',
      capacity: { filled: 89, total: 150 },
      status: 'Open',
      coordinates: { lat: -1.5334, lng: 29.2283 }
    },
    {
      id: 3,
      name: 'Nyabihu Community Hall',
      location: 'Nyabihu',
      distance: '12.4 km',
      capacity: { filled: 67, total: 100 },
      status: 'Limited',
      coordinates: { lat: -1.4833, lng: 29.4833 }
    }
  ]);

  // AI Risk State
  const [aiRiskScore, setAiRiskScore] = useState(87);
  const [aiRiskAnalysis, setAiRiskAnalysis] = useState({
    primaryRisk: 'Flooding',
    secondaryRisk: 'Landslide',
    confidence: 94,
    recommendation: 'Seek higher ground immediately'
  });

  // Safe Route State
  const [safeRoute, setSafeRoute] = useState({
    distance: '2.3 km',
    eta: '8 min',
    routeType: 'Fastest',
    coordinates: []
  });

  // Add activity log entry
  const addActivityLog = useCallback((type, severity, message, icon) => {
    const newLog = {
      id: Date.now(),
      type,
      severity,
      message,
      timestamp: new Date(),
      icon
    };
    setActivityFeed(prev => [newLog, ...prev].slice(0, 20)); // Keep last 20 entries
  }, []);

  // SOS Handler
  const handleSOSClick = useCallback(() => {
    setSosModalOpen(true);
    setSosCountdown(5);
  }, []);

  const confirmSOS = useCallback(() => {
    setSosActive(true);
    setSosModalOpen(false);
    addActivityLog('sos', 'critical', 'SOS Emergency Alert Sent - GPS coordinates shared with emergency services', 'sos');
  }, [addActivityLog]);

  const cancelSOS = useCallback(() => {
    setSosModalOpen(false);
    setSosActive(false);
  }, []);

  // Status Update Handler
  const handleStatusUpdate = useCallback((newStatus) => {
    setUserStatus(newStatus);
    setStatusLastUpdate(new Date());
    setStatusDropdownOpen(false);
    addActivityLog('status', newStatus === 'SAFE' ? 'info' : 'high', `You updated your status to ${newStatus}`, newStatus === 'SAFE' ? 'check' : 'alert');
  }, [addActivityLog]);

  // Shelter Selection Handler
  const handleShelterSelect = useCallback((shelter) => {
    setSelectedShelter(shelter);
    setSafeRoute({
      distance: shelter.distance,
      eta: `${Math.ceil(parseFloat(shelter.distance) * 3.5)} min`,
      routeType: 'Fastest',
      coordinates: []
    });
    addActivityLog('navigation', 'info', `Selected route to ${shelter.name}`, 'navigation');
  }, [addActivityLog]);

  // Real-time simulation for metrics
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => {
        const newRainfall = Math.max(100, Math.min(200, prev.rainfall.value + (Math.random() - 0.5) * 10));
        const newWindSpeed = Math.max(20, Math.min(80, prev.windSpeed.value + (Math.random() - 0.5) * 5));
        const newRiskScore = Math.max(70, Math.min(95, prev.disasterRisk.value + (Math.random() - 0.5) * 3));
        const newTrend = [...prev.disasterRisk.trend.slice(1), newRiskScore];

        return {
          ...prev,
          rainfall: { ...prev.rainfall, value: Math.round(newRainfall) },
          windSpeed: { ...prev.windSpeed, value: Math.round(newWindSpeed) },
          disasterRisk: { value: Math.round(newRiskScore), trend: newTrend }
        };
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // SOS Countdown
  useEffect(() => {
    if (sosModalOpen && sosCountdown > 0) {
      const timer = setTimeout(() => setSosCountdown(prev => prev - 1), 1000);
      return () => clearTimeout(timer);
    } else if (sosModalOpen && sosCountdown === 0) {
      confirmSOS();
    }
  }, [sosModalOpen, sosCountdown, confirmSOS]);

  // AI Risk Animation on mount
  useEffect(() => {
    let currentScore = 0;
    const targetScore = 87;
    const duration = 1500;
    const interval = 16;
    const increment = targetScore / (duration / interval);

    const timer = setInterval(() => {
      currentScore += increment;
      if (currentScore >= targetScore) {
        setAiRiskScore(targetScore);
        clearInterval(timer);
      } else {
        setAiRiskScore(Math.round(currentScore));
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  // Update AI Risk based on selected region
  useEffect(() => {
    if (selectedRegion) {
      const regionData = {
        'Kigali': { score: 87, primary: 'Flooding', secondary: 'Landslide', confidence: 94 },
        'Rubavu': { score: 92, primary: 'Landslide', secondary: 'Flooding', confidence: 89 },
        'Nyabihu': { score: 78, primary: 'Flooding', secondary: 'Wind', confidence: 91 }
      };
      const data = regionData[selectedRegion] || regionData['Kigali'];
      setAiRiskScore(data.score);
      setAiRiskAnalysis({
        primaryRisk: data.primary,
        secondaryRisk: data.secondary,
        confidence: data.confidence,
        recommendation: data.score > 85 ? 'Seek higher ground immediately' : 'Monitor situation closely'
      });
    }
  }, [selectedRegion]);

  const value = {
    // SOS
    sosActive,
    sosModalOpen,
    sosCountdown,
    handleSOSClick,
    confirmSOS,
    cancelSOS,
    // User Status
    userStatus,
    statusLastUpdate,
    statusDropdownOpen,
    setStatusDropdownOpen,
    handleStatusUpdate,
    // Activity Feed
    activityFeed,
    addActivityLog,
    // Voice Assistant
    voicePlaying,
    setVoicePlaying,
    voiceLanguage,
    setVoiceLanguage,
    // Metrics
    metrics,
    // Map
    mapZoom,
    setMapZoom,
    mapLayers,
    setMapLayers,
    selectedRegion,
    setSelectedRegion,
    // Shelters
    shelters,
    selectedShelter,
    setSelectedShelter,
    handleShelterSelect,
    // AI Risk
    aiRiskScore,
    aiRiskAnalysis,
    // Safe Route
    safeRoute
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
};
