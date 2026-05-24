import React, { useState } from 'react';
import { DashboardProvider } from './context/DashboardContext';
import { VoiceNavigationProvider } from './context/VoiceNavigationContext';
import DashboardSidebar from './components/DashboardSidebar';
import RealtimeSatelliteMap from './components/RealtimeSatelliteMap';
import MetricCardsRow from './components/MetricCardsRow';
import AIRiskAnalysisPanelNew from './components/AIRiskAnalysisPanelNew';
import NearbySheltersPanelNew from './components/NearbySheltersPanelNew';
import LiveWeatherDetailsPanel from './components/LiveWeatherDetailsPanel';
import FamilySafetyNetworkWidget from './components/FamilySafetyNetworkWidget';
import MyStatusWidget from './components/MyStatusWidget';
import AISafeRouteWidget from './components/AISafeRouteWidget';
import SafetyActivityFeedWidget from './components/SafetyActivityFeedWidget';
import VoiceAssistantWidget from './components/VoiceAssistantWidget';
import ReportsPanel from './components/ReportsPanel';
import AlertsPanel from './components/AlertsPanel';
import SettingsPanel from './components/SettingsPanel';

const CitizenDashboardContent = () => {
  const [activeTab, setActiveTab] = useState('satellite');
  const [lang, setLang] = useState('en');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [showReportsPanel, setShowReportsPanel] = useState(false);
  const [showAlertsPanel, setShowAlertsPanel] = useState(false);
  const [showSettingsPanel, setShowSettingsPanel] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Sidebar */}
      <DashboardSidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        isCollapsed={isSidebarCollapsed}
        setIsSidebarCollapsed={setIsSidebarCollapsed}
        onReportsClick={() => setShowReportsPanel(true)}
        onAlertsClick={() => setShowAlertsPanel(true)}
        onSettingsClick={() => setShowSettingsPanel(true)}
      />

      {/* Main Content */}
      <div className={`transition-all duration-300 ${isSidebarCollapsed ? 'ml-20' : 'ml-72'}`}>
        {/* Dashboard Content */}
        <div className="p-4 space-y-4">
          {/* Metric Cards Row */}
          <MetricCardsRow lang={lang} />

          {/* Central Layout: Map & Right Sidebar Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Left Column - Main Map View (~70% width) */}
            <div className="lg:col-span-8">
              <div className="h-[500px] lg:h-[600px] rounded-2xl overflow-hidden border border-slate-800/50 shadow-2xl">
                <RealtimeSatelliteMap lang={lang} />
              </div>
            </div>

            {/* Right Column - AI Control Panels (~30% width) */}
            <div className="lg:col-span-4 space-y-4">
              {/* AI Risk Analysis Panel */}
              <AIRiskAnalysisPanelNew lang={lang} />

              {/* Nearby Shelters Panel */}
              <NearbySheltersPanelNew lang={lang} />

              {/* Live Weather Details Panel */}
              <LiveWeatherDetailsPanel lang={lang} />
            </div>
          </div>

          {/* Bottom Feature Widgets Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Family Safety Network */}
            <div className="lg:col-span-1">
              <FamilySafetyNetworkWidget lang={lang} />
            </div>

            {/* My Status */}
            <div className="lg:col-span-1">
              <MyStatusWidget lang={lang} />
            </div>

            {/* AI Safe Route */}
            <div className="lg:col-span-1">
              <AISafeRouteWidget lang={lang} />
            </div>

            {/* Safety Activity Feed */}
            <div className="lg:col-span-1">
              <SafetyActivityFeedWidget lang={lang} />
            </div>

            {/* Voice Assistant */}
            <div className="lg:col-span-1">
              <VoiceAssistantWidget lang={lang} setLang={setLang} />
            </div>
          </div>
        </div>
      </div>

      {/* Global Animations */}
      <style>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
        @keyframes scan {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(100%);
          }
        }
        @keyframes glow {
          0%, 100% {
            box-shadow: 0 0 5px currentColor, 0 0 10px currentColor;
          }
          50% {
            box-shadow: 0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor;
          }
        }
        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        .animate-scan {
          animation: scan 3s linear infinite;
        }
        .animate-glow {
          animation: glow 2s ease-in-out infinite;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* Modal Panels */}
      {showReportsPanel && (
        <ReportsPanel 
          lang={lang} 
          onClose={() => setShowReportsPanel(false)} 
        />
      )}

      {showAlertsPanel && (
        <AlertsPanel 
          lang={lang} 
          onClose={() => setShowAlertsPanel(false)} 
        />
      )}

      {showSettingsPanel && (
        <SettingsPanel 
          lang={lang} 
          onClose={() => setShowSettingsPanel(false)} 
        />
      )}
    </div>
  );
};

const CitizenDashboard = () => {
  return (
    <DashboardProvider>
      <VoiceNavigationProvider>
        <CitizenDashboardContent />
      </VoiceNavigationProvider>
    </DashboardProvider>
  );
};

export default CitizenDashboard;
