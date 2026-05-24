import React from 'react';
import { useVoiceNavigation } from '../context/VoiceNavigationContext';

// Simple SVG icons
const Settings = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.72v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
);

const Mic = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
    <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
    <line x1="12" y1="19" x2="12" y2="23"></line>
    <line x1="8" y1="23" x2="16" y2="23"></line>
  </svg>
);

const Volume2 = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
  </svg>
);

const X = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const SettingsPanel = ({ lang = 'en', onClose }) => {
  const {
    voiceEnabled,
    toggleVoice,
    speechVolume,
    setSpeechVolume,
    speechPitch,
    setSpeechPitch,
    speechRate,
    setSpeechRate
  } = useVoiceNavigation();

  return (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-panel-title"
    >
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
              <Settings className="w-5 h-5 text-emerald-400" />
            </div>
            <h2 id="settings-panel-title" className="text-xl font-bold text-white">
              Settings
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-800 transition-colors text-slate-400 hover:text-white"
            aria-label="Close settings panel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Settings Content */}
        <div className="p-6 space-y-6">
          {/* Voice Navigation Section */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Mic className="w-5 h-5 text-emerald-400" />
              <h3 className="text-lg font-semibold text-white">Voice Navigation</h3>
            </div>

            {/* Voice Toggle */}
            <div className="flex items-center justify-between p-4 bg-slate-800/50 border border-slate-700/50 rounded-xl mb-4">
              <div>
                <p className="text-sm font-medium text-white">Enable Voice Commands</p>
                <p className="text-xs text-slate-400">Allow voice control for navigation and actions</p>
              </div>
              <button
                onClick={toggleVoice}
                className={`w-12 h-6 rounded-full transition-all ${
                  voiceEnabled ? 'bg-emerald-500' : 'bg-slate-600'
                }`}
                aria-label={voiceEnabled ? 'Disable voice commands' : 'Enable voice commands'}
                aria-pressed={voiceEnabled}
              >
                <div 
                  className={`w-5 h-5 rounded-full bg-white transition-all ${
                    voiceEnabled ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            {/* Voice Commands Info */}
            {voiceEnabled && (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl mb-4">
                <p className="text-sm font-medium text-emerald-400 mb-2">Available Voice Commands:</p>
                <ul className="text-xs text-slate-300 space-y-1">
                  <li>• "Go to weather/learning/reports"</li>
                  <li>• "Status safe/danger/help"</li>
                  <li>• "Read alerts"</li>
                  <li>• "Emergency SOS"</li>
                  <li>• "Find shelter"</li>
                  <li>• "Family status"</li>
                  <li>• "Safe route"</li>
                  <li>• Press Space to toggle listening</li>
                </ul>
              </div>
            )}
          </section>

          {/* Speech Synthesis Section */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Volume2 className="w-5 h-5 text-emerald-400" />
              <h3 className="text-lg font-semibold text-white">Speech Settings</h3>
            </div>

            {/* Volume */}
            <div className="p-4 bg-slate-800/50 border border-slate-700/50 rounded-xl mb-4">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-white" htmlFor="settings-volume">
                  Volume
                </label>
                <span className="text-xs text-slate-400">{Math.round(speechVolume * 100)}%</span>
              </div>
              <input
                id="settings-volume"
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={speechVolume}
                onChange={(e) => setSpeechVolume(parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                aria-label="Speech volume"
              />
            </div>

            {/* Pitch */}
            <div className="p-4 bg-slate-800/50 border border-slate-700/50 rounded-xl mb-4">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-white" htmlFor="settings-pitch">
                  Pitch
                </label>
                <span className="text-xs text-slate-400">{speechPitch.toFixed(1)}</span>
              </div>
              <input
                id="settings-pitch"
                type="range"
                min="0.5"
                max="2"
                step="0.1"
                value={speechPitch}
                onChange={(e) => setSpeechPitch(parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                aria-label="Speech pitch"
              />
            </div>

            {/* Rate */}
            <div className="p-4 bg-slate-800/50 border border-slate-700/50 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-white" htmlFor="settings-rate">
                  Speech Rate
                </label>
                <span className="text-xs text-slate-400">{speechRate.toFixed(1)}x</span>
              </div>
              <input
                id="settings-rate"
                type="range"
                min="0.5"
                max="2"
                step="0.1"
                value={speechRate}
                onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                aria-label="Speech rate"
              />
            </div>
          </section>

          {/* Accessibility Section */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Settings className="w-5 h-5 text-emerald-400" />
              <h3 className="text-lg font-semibold text-white">Accessibility</h3>
            </div>

            <div className="p-4 bg-slate-800/50 border border-slate-700/50 rounded-xl">
              <p className="text-sm text-slate-300 mb-2">
                This application is designed with WCAG 2.1 AA/AAA accessibility standards in mind.
              </p>
              <ul className="text-xs text-slate-400 space-y-1">
                <li>• Full keyboard navigation support</li>
                <li>• Screen reader compatible</li>
                <li>• Voice control for visually impaired users</li>
                <li>• High contrast visual indicators</li>
                <li>• ARIA labels and live regions</li>
              </ul>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-700">
          <button
            onClick={onClose}
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl py-3 px-4 text-sm font-semibold transition-all"
            aria-label="Save settings and close"
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
