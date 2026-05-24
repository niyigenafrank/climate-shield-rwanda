import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AdminDashboardContext = createContext();

export const useAdminDashboard = () => {
  const context = useContext(AdminDashboardContext);
  if (!context) {
    throw new Error('useAdminDashboard must be used within an AdminDashboardProvider');
  }
  return context;
};

export const AdminDashboardProvider = ({ children }) => {
  // Alert State
  const [alertCount, setAlertCount] = useState(12);
  const [alertBannerVisible, setAlertBannerVisible] = useState(true);
  const [selectedAlert, setSelectedAlert] = useState(null);

  // Metrics State
  const [metrics, setMetrics] = useState({
    activeAlerts: { value: 12, change: '+3 from last hour', trend: [10, 11, 12, 11, 13, 12] },
    affectedDistricts: { value: 18, change: '+5 from yesterday', trend: [13, 14, 15, 16, 17, 18] },
    populationAtRisk: { value: 245768, change: '+12,456 from yesterday', trend: [233000, 235000, 238000, 240000, 242000, 245768] },
    activeShelters: { value: 156, change: '+8 new shelters', trend: [148, 149, 150, 152, 154, 156] },
    satelliteScans: { value: 98, change: 'Coverage Rate', trend: [95, 96, 96, 97, 97, 98] },
    systemHealth: { value: 98, change: 'All Systems Operational', trend: [97, 97, 98, 98, 98, 98] }
  });

  // AI Risk State
  const [aiRiskScore, setAiRiskScore] = useState(87);
  const [aiRiskAnalysis, setAiRiskAnalysis] = useState({
    primaryRisk: 'Flooding',
    regions: ['Western Province', 'Nyamasheke', 'Rubavu', 'Rusizi'],
    secondaryRisk: 'Landslide',
    secondaryRegions: ['Musanze', 'Nyabihu'],
    recommendation: 'High probability of flooding in Western Province and parts of Nyamasheke, Rubavu, Rusizi. Landslide risk also elevated in Musanze and Nyabihu.'
  });

  // Disaster Breakdown State
  const [disasterBreakdown] = useState([
    { type: 'Flood', count: 42, percentage: 58, color: '#EF4444' },
    { type: 'Landslide', count: 15, percentage: 21, color: '#F97316' },
    { type: 'Storm', count: 8, percentage: 11, color: '#EAB308' },
    { type: 'Drought', count: 4, percentage: 6, color: '#10B981' },
    { type: 'Other', count: 3, percentage: 4, color: '#6B7280' }
  ]);

  // Recent Alerts State
  const [recentAlerts, setRecentAlerts] = useState([
    { id: 1, title: 'Heavy Rainfall in Rubavu District', severity: 'High Flood Risk', time: '2 min ago', color: 'red' },
    { id: 2, title: 'Landslide detected in Nyabihu', severity: 'Moderate Risk', time: '18 min ago', color: 'orange' },
    { id: 3, title: 'River overflow in Rusizi', severity: 'Extreme Flood Risk', time: '35 min ago', color: 'red' },
    { id: 4, title: 'Strong winds in Nyagatare', severity: 'Moderate Risk', time: '1 hour ago', color: 'orange' }
  ]);

  // Rainfall Data State
  const [rainfallData] = useState([
    { district: 'Rubavu', rainfall: 145 },
    { district: 'Rusizi', rainfall: 132 },
    { district: 'Nyamasheke', rainfall: 118 },
    { district: 'Karongi', rainfall: 95 },
    { district: 'Nyabihu', rainfall: 87 },
    { district: 'Musanze', rainfall: 72 },
    { district: 'Rutsiro', rainfall: 65 }
  ]);

  // Population by Province State
  const [populationByProvince] = useState([
    { province: 'Western Province', population: 125456, status: 'red' },
    { province: 'Northern Province', population: 65231, status: 'orange' },
    { province: 'Southern Province', population: 35124, status: 'yellow' },
    { province: 'Eastern Province', population: 20957, status: 'green' }
  ]);

  // Shelter Capacity State
  const [shelterCapacity, setShelterCapacity] = useState({
    percentage: 68,
    total: 48560,
    occupied: 32998,
    available: 15562
  });

  // System Activity Log State
  const [activityLogs, setActivityLogs] = useState([
    { id: 1, message: 'Satellite data updated', time: '2 min ago', type: 'system' },
    { id: 2, message: 'AI model recalibrated', time: '5 min ago', type: 'system' },
    { id: 3, message: 'New alert generated', time: '7 min ago', type: 'alert' },
    { id: 4, message: 'Weather data refreshed', time: '9 min ago', type: 'system' },
    { id: 5, message: 'Emergency report submitted', time: '12 min ago', type: 'report' }
  ]);

  // System Health State
  const [systemHealth] = useState({
    percentage: 98,
    status: 'All systems running smoothly',
    lastUpdated: new Date()
  });

  // Navigation State
  const [activeNav, setActiveNav] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Add activity log entry
  const addActivityLog = useCallback((message, type = 'system') => {
    const newLog = {
      id: Date.now(),
      message,
      time: 'Just now',
      type
    };
    setActivityLogs(prev => [newLog, ...prev].slice(0, 10));
  }, []);

  // Dismiss alert
  const dismissAlert = useCallback((alertId) => {
    setRecentAlerts(prev => prev.filter(alert => alert.id !== alertId));
    setAlertCount(prev => Math.max(0, prev - 1));
    addActivityLog(`Alert #${alertId} dismissed`, 'system');
  }, [addActivityLog]);

  // Real-time simulation
  useEffect(() => {
    const interval = setInterval(() => {
      // Update metrics with small fluctuations
      setMetrics(prev => ({
        activeAlerts: {
          ...prev.activeAlerts,
          value: Math.max(10, prev.activeAlerts.value + Math.floor(Math.random() * 3) - 1),
          trend: [...prev.activeAlerts.trend.slice(1), prev.activeAlerts.value + Math.floor(Math.random() * 3) - 1]
        },
        affectedDistricts: {
          ...prev.affectedDistricts,
          value: Math.max(15, prev.affectedDistricts.value + Math.floor(Math.random() * 2) - 1),
          trend: [...prev.affectedDistricts.trend.slice(1), prev.affectedDistricts.value + Math.floor(Math.random() * 2) - 1]
        },
        populationAtRisk: {
          ...prev.populationAtRisk,
          value: prev.populationAtRisk.value + Math.floor(Math.random() * 1000) - 500,
          trend: [...prev.populationAtRisk.trend.slice(1), prev.populationAtRisk.value + Math.floor(Math.random() * 1000) - 500]
        },
        activeShelters: {
          ...prev.activeShelters,
          value: Math.max(150, prev.activeShelters.value + Math.floor(Math.random() * 2) - 1),
          trend: [...prev.activeShelters.trend.slice(1), prev.activeShelters.value + Math.floor(Math.random() * 2) - 1]
        },
        satelliteScans: {
          ...prev.satelliteScans,
          value: Math.min(100, Math.max(95, prev.satelliteScans.value + Math.floor(Math.random() * 2) - 1)),
          trend: [...prev.satelliteScans.trend.slice(1), prev.satelliteScans.value + Math.floor(Math.random() * 2) - 1]
        },
        systemHealth: {
          ...prev.systemHealth,
          value: Math.min(100, Math.max(95, prev.systemHealth.value + Math.floor(Math.random() * 2) - 1)),
          trend: [...prev.systemHealth.trend.slice(1), prev.systemHealth.value + Math.floor(Math.random() * 2) - 1]
        }
      }));

      // Update shelter capacity
      setShelterCapacity(prev => ({
        ...prev,
        percentage: Math.min(95, Math.max(60, prev.percentage + Math.floor(Math.random() * 3) - 1)),
        occupied: prev.occupied + Math.floor(Math.random() * 50) - 25,
        available: prev.available - Math.floor(Math.random() * 50) + 25
      }));

      // Update activity log timestamps
      setActivityLogs(prev => prev.map(log => ({
        ...log,
        time: log.time === 'Just now' ? 'Just now' : `${parseInt(log.time) + 1} min ago`
      })));

      // Add random system log occasionally
      if (Math.random() > 0.7) {
        const systemMessages = [
          'Satellite scan completed',
          'AI analysis updated',
          'Weather data synchronized',
          'Alert notification sent',
          'System health check passed'
        ];
        addActivityLog(systemMessages[Math.floor(Math.random() * systemMessages.length)], 'system');
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [addActivityLog]);

  // Update system health timestamp
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemHealth(prev => ({
        ...prev,
        lastUpdated: new Date()
      }));
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const value = {
    // Alert State
    alertCount,
    setAlertCount,
    alertBannerVisible,
    setAlertBannerVisible,
    selectedAlert,
    setSelectedAlert,
    dismissAlert,
    // Metrics
    metrics,
    setMetrics,
    // AI Risk
    aiRiskScore,
    setAiRiskScore,
    aiRiskAnalysis,
    setAiRiskAnalysis,
    // Disaster Breakdown
    disasterBreakdown,
    // Recent Alerts
    recentAlerts,
    setRecentAlerts,
    // Rainfall Data
    rainfallData,
    // Population by Province
    populationByProvince,
    // Shelter Capacity
    shelterCapacity,
    setShelterCapacity,
    // Activity Logs
    activityLogs,
    addActivityLog,
    // System Health
    systemHealth,
    // Navigation
    activeNav,
    setActiveNav,
    sidebarCollapsed,
    setSidebarCollapsed
  };

  return (
    <AdminDashboardContext.Provider value={value}>
      {children}
    </AdminDashboardContext.Provider>
  );
};
