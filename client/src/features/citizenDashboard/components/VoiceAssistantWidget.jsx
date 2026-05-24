import React, { useState, useEffect, useRef } from 'react';
import { useVoiceNavigation } from '../context/VoiceNavigationContext';

// Simple SVG icons
const Volume2 = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
  </svg>
);

const Play = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="5 3 19 12 5 21 5 3"></polygon>
  </svg>
);

const Pause = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="6" y="4" width="4" height="16"></rect>
    <rect x="14" y="4" width="4" height="16"></rect>
  </svg>
);

const Globe = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
    <path d="M2 12h20"></path>
  </svg>
);

const AlertTriangle = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
    <line x1="12" y1="9" x2="12" y2="13"></line>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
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

const Settings = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.72v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
);

const VoiceAssistantWidget = ({ lang, setLang }) => {
  const {
    isListening,
    startListening,
    stopListening,
    isSpeaking,
    speak,
    currentAnnouncement,
    voiceEnabled,
    toggleVoice,
    speechVolume,
    setSpeechVolume,
    speechPitch,
    setSpeechPitch,
    speechRate,
    setSpeechRate
  } = useVoiceNavigation();

  const [showSettings, setShowSettings] = useState(false);
  const [visualizerBars, setVisualizerBars] = useState(Array(20).fill(8));
  const animationRef = useRef(null);

  // Audio visualizer animation
  useEffect(() => {
    if (isSpeaking) {
      const animate = () => {
        setVisualizerBars(prev => 
          prev.map(() => 8 + Math.random() * 40)
        );
        animationRef.current = requestAnimationFrame(animate);
      };
      animationRef.current = requestAnimationFrame(animate);
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      setVisualizerBars(Array(20).fill(8));
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isSpeaking]);

  const announcement = lang === 'rw' 
    ? 'Iburira. Imvura iraguka hafi y\'umwuzure. Kwerekeza mu bwiyunge buhagaste.'
    : 'Warning. Heavy flood detected nearby. Please move to the nearest safe shelter.';

  const languages = [
    { code: 'en', label: 'English', flag: '🇬🇧' },
    { code: 'rw', label: 'Kinyarwanda', flag: '🇷🇼' },
    { code: 'fr', label: 'Français', flag: '🇫🇷' },
  ];

  const handlePlayAnnouncement = () => {
    speak(announcement);
  };

  const handleVoiceToggle = () => {
    toggleVoice();
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Volume2 className="w-5 h-5 text-emerald-400" />
          <h3 className="text-sm font-semibold text-white">Voice Assistant</h3>
        </div>
        <button
          onClick={handleVoiceToggle}
          className={`p-2 rounded-lg transition-colors ${
            voiceEnabled 
              ? 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30' 
              : 'bg-slate-700 text-slate-400 hover:bg-slate-600'
          }`}
          aria-label={voiceEnabled ? 'Disable voice navigation' : 'Enable voice navigation'}
          aria-pressed={voiceEnabled}
        >
          <Mic className="w-4 h-4" />
        </button>
      </div>

      {/* Audio Visualizer */}
      <div 
        className="flex items-center justify-center gap-1 mb-4 h-16 bg-slate-900/50 rounded-xl border border-slate-700/50 overflow-hidden"
        role="status"
        aria-label={isSpeaking ? 'Voice assistant speaking' : 'Voice assistant idle'}
        aria-live="polite"
      >
        {visualizerBars.map((height, i) => (
          <div
            key={i}
            className="w-1 bg-emerald-500 rounded-full transition-all duration-75"
            style={{
              height: `${height}px`,
              transitionTimingFunction: 'ease-out'
            }}
          />
        ))}
      </div>

      {/* Voice Status */}
      {isListening && (
        <div className="mb-4 p-2 rounded-lg bg-red-500/20 border border-red-500/50 text-center">
          <p className="text-xs text-red-400 font-medium animate-pulse">
            Listening... (Press Space to stop)
          </p>
        </div>
      )}

      {/* Language Toggle */}
      <div className="flex items-center justify-center gap-2 mb-4">
        <Globe className="w-4 h-4 text-slate-400" />
        <select
          value={lang}
          onChange={(e) => setLang(e.target.value)}
          className="bg-slate-900/50 border border-slate-700/50 rounded-lg px-3 py-1.5 text-xs text-white hover:border-emerald-500/50 transition-all cursor-pointer"
          aria-label="Select language"
        >
          {languages.map((language) => (
            <option key={language.code} value={language.code}>
              {language.flag} {language.label}
            </option>
          ))}
        </select>
      </div>

      {/* Text Readout */}
      <div className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-3 mb-4">
        <div className="flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-slate-300 leading-relaxed">
            {currentAnnouncement || announcement}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2">
        <button
          onClick={handlePlayAnnouncement}
          disabled={!voiceEnabled}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-full py-3 px-4 text-xs font-semibold transition-all flex items-center justify-center gap-2 group"
          aria-label="Play announcement"
        >
          {isSpeaking ? (
            <>
              <Pause className="w-4 h-4" />
              Speaking...
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              Play Announcement
            </>
          )}
        </button>

        <button
          onClick={isListening ? stopListening : startListening}
          disabled={!voiceEnabled}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-full py-3 px-4 text-xs font-semibold transition-all flex items-center justify-center gap-2"
          aria-label={isListening ? 'Stop listening' : 'Start listening for voice commands'}
        >
          <Mic className="w-4 h-4" />
          {isListening ? 'Stop Listening' : 'Start Listening'}
        </button>

        <button
          onClick={() => setShowSettings(!showSettings)}
          className="w-full bg-slate-700 hover:bg-slate-600 text-white rounded-full py-2 px-4 text-xs font-medium transition-all flex items-center justify-center gap-2"
          aria-label="Toggle voice settings"
          aria-expanded={showSettings}
        >
          <Settings className="w-4 h-4" />
          Voice Settings
        </button>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <div className="mt-4 p-4 bg-slate-900/50 border border-slate-700/50 rounded-xl space-y-4">
          <h4 className="text-sm font-semibold text-white mb-3">Voice Settings</h4>
          
          {/* Volume */}
          <div>
            <label className="block text-xs text-slate-400 mb-2" htmlFor="speech-volume">
              Volume: {Math.round(speechVolume * 100)}%
            </label>
            <input
              id="speech-volume"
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
          <div>
            <label className="block text-xs text-slate-400 mb-2" htmlFor="speech-pitch">
              Pitch: {speechPitch.toFixed(1)}
            </label>
            <input
              id="speech-pitch"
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
          <div>
            <label className="block text-xs text-slate-400 mb-2" htmlFor="speech-rate">
              Rate: {speechRate.toFixed(1)}
            </label>
            <input
              id="speech-rate"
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
        </div>
      )}

      {/* Voice Commands Help */}
      <div className="mt-4 p-3 bg-slate-900/30 border border-slate-700/30 rounded-xl">
        <p className="text-xs text-slate-400 mb-2 font-medium">Voice Commands:</p>
        <ul className="text-[10px] text-slate-500 space-y-1">
          <li>• "Go to weather/learning/reports"</li>
          <li>• "Status safe/danger/help"</li>
          <li>• "Read alerts"</li>
          <li>• "Emergency SOS"</li>
          <li>• "Find shelter"</li>
          <li>• Press Space to toggle listening</li>
        </ul>
      </div>
    </div>
  );
};

export default VoiceAssistantWidget;
