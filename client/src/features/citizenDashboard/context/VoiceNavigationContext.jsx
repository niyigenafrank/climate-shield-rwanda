import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const VoiceNavigationContext = createContext(null);

export const useVoiceNavigation = () => {
  const context = useContext(VoiceNavigationContext);
  if (!context) {
    throw new Error('useVoiceNavigation must be used within VoiceNavigationProvider');
  }
  return context;
};

export const VoiceNavigationProvider = ({ children }) => {
  // Voice Recognition State
  const [isListening, setIsListening] = useState(false);
  const [lastCommand, setLastCommand] = useState('');
  const [recognition, setRecognition] = useState(null);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [speechVolume, setSpeechVolume] = useState(1);
  const [speechPitch, setSpeechPitch] = useState(1);
  const [speechRate, setSpeechRate] = useState(1);

  // Speech Synthesis State
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [synthesis, setSynthesis] = useState(null);

  // Navigation State
  const [currentRoute, setCurrentRoute] = useState('satellite');
  const [currentAnnouncement, setCurrentAnnouncement] = useState('');

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      const recognitionInstance = new SpeechRecognition();
      recognitionInstance.continuous = false;
      recognitionInstance.interimResults = false;
      recognitionInstance.lang = 'en-US';

      recognitionInstance.onresult = (event) => {
        const command = event.results[0][0].transcript.toLowerCase().trim();
        setLastCommand(command);
        processVoiceCommand(command);
      };

      recognitionInstance.onend = () => {
        setIsListening(false);
      };

      recognitionInstance.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      setRecognition(recognitionInstance);
    } else {
      console.warn('Speech Recognition API not supported');
    }

    // Initialize Speech Synthesis
    const synth = window.speechSynthesis;
    if (synth) {
      setSynthesis(synth);
      synth.onvoiceschanged = () => {
        // Voices loaded
      };
    }

    return () => {
      if (recognitionInstance) {
        recognitionInstance.abort();
      }
      if (synth) {
        synth.cancel();
      }
    };
  }, []);

  // Voice Command Processing
  const processVoiceCommand = useCallback((command) => {
    if (!voiceEnabled) return;

    // Navigation Commands
    if (command.includes('go to weather') || command.includes('weather')) {
      speak('Navigating to Weather');
      setCurrentRoute('weather');
    } else if (command.includes('go to learning') || command.includes('learning')) {
      speak('Navigating to Learning');
      setCurrentRoute('learning');
    } else if (command.includes('go to satellite') || command.includes('satellite') || command.includes('map')) {
      speak('Navigating to Live Satellite Monitor');
      setCurrentRoute('satellite');
    } else if (command.includes('go to reports') || command.includes('reports')) {
      speak('Navigating to Reports');
      setCurrentRoute('reports');
    } else if (command.includes('go to alerts') || command.includes('alerts')) {
      speak('Navigating to Alerts');
      setCurrentRoute('alerts');
    } else if (command.includes('go to settings') || command.includes('settings')) {
      speak('Navigating to Settings');
      setCurrentRoute('settings');
    }
    // Status Commands
    else if (command.includes('status safe') || command.includes('safe')) {
      speak('Status updated to Safe');
      // Trigger status update
      window.dispatchEvent(new CustomEvent('voice-status-update', { detail: 'safe' }));
    } else if (command.includes('status danger') || command.includes('danger')) {
      speak('Status updated to Danger');
      window.dispatchEvent(new CustomEvent('voice-status-update', { detail: 'danger' }));
    } else if (command.includes('status help') || command.includes('help')) {
      speak('Status updated to Help Needed');
      window.dispatchEvent(new CustomEvent('voice-status-update', { detail: 'help' }));
    }
    // Alert Commands
    else if (command.includes('read alerts') || command.includes('alerts')) {
      speak('Reading active alerts');
      window.dispatchEvent(new CustomEvent('voice-read-alerts'));
    }
    // Emergency Commands
    else if (command.includes('emergency sos') || command.includes('sos') || command.includes('emergency')) {
      speak('Emergency SOS activated. Help is on the way.');
      window.dispatchEvent(new CustomEvent('voice-emergency-sos'));
    }
    // Shelter Commands
    else if (command.includes('find shelter') || command.includes('shelter')) {
      speak('Finding nearest shelter');
      window.dispatchEvent(new CustomEvent('voice-find-shelter'));
    }
    // Family Commands
    else if (command.includes('family status') || command.includes('family')) {
      speak('Checking family status');
      window.dispatchEvent(new CustomEvent('voice-family-status'));
    }
    // Route Commands
    else if (command.includes('safe route') || command.includes('route')) {
      speak('Calculating safe route');
      window.dispatchEvent(new CustomEvent('voice-safe-route'));
    }
    // Help Commands
    else if (command.includes('help') || command.includes('what can i say')) {
      speak('You can say: go to weather, go to learning, status safe, read alerts, emergency SOS, find shelter, family status, or safe route');
    }
    else {
      speak('Command not recognized. Say help for available commands.');
    }
  }, [voiceEnabled]);

  // Start Listening
  const startListening = useCallback(() => {
    if (recognition && voiceEnabled) {
      try {
        recognition.start();
        setIsListening(true);
        speak('Listening for commands');
      } catch (error) {
        console.error('Error starting recognition:', error);
      }
    }
  }, [recognition, voiceEnabled]);

  // Stop Listening
  const stopListening = useCallback(() => {
    if (recognition) {
      recognition.stop();
      setIsListening(false);
      speak('Voice recognition stopped');
    }
  }, [recognition]);

  // Text-to-Speech Function
  const speak = useCallback((text, options = {}) => {
    if (!synthesis || !voiceEnabled) return;

    synthesis.cancel(); // Cancel any ongoing speech

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.volume = options.volume !== undefined ? options.volume : speechVolume;
    utterance.pitch = options.pitch !== undefined ? options.pitch : speechPitch;
    utterance.rate = options.rate !== undefined ? options.rate : speechRate;
    utterance.lang = 'en-US';

    utterance.onstart = () => {
      setIsSpeaking(true);
      setCurrentAnnouncement(text);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      setCurrentAnnouncement('');
    };

    utterance.onerror = (event) => {
      console.error('Speech synthesis error:', event.error);
      setIsSpeaking(false);
    };

    synthesis.speak(utterance);
  }, [synthesis, voiceEnabled, speechVolume, speechPitch, speechRate]);

  // Announce Route Change
  const announceRouteChange = useCallback((routeName) => {
    const announcements = {
      satellite: 'Navigated to Live Satellite Monitor',
      weather: 'Navigated to Weather',
      learning: 'Navigated to Learning',
      reports: 'Navigated to Reports',
      alerts: 'Navigated to Alerts',
      settings: 'Navigated to Settings'
    };
    speak(announcements[routeName] || `Navigated to ${routeName}`);
  }, [speak]);

  // Announce Alert
  const announceAlert = useCallback((alertText, severity = 'warning') => {
    const prefix = severity === 'critical' ? 'Critical alert' : 'Warning';
    speak(`${prefix}: ${alertText}`);
  }, [speak]);

  // Toggle Voice
  const toggleVoice = useCallback(() => {
    setVoiceEnabled(prev => {
      const newState = !prev;
      if (newState) {
        speak('Voice navigation enabled');
      } else {
        if (synthesis) synthesis.cancel();
        if (recognition) recognition.abort();
      }
      return newState;
    });
  }, [synthesis, recognition, speak]);

  // Spacebar Trigger
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.code === 'Space' && !event.repeat) {
        event.preventDefault();
        if (isListening) {
          stopListening();
        } else {
          startListening();
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isListening, startListening, stopListening]);

  const value = {
    // Voice Recognition
    isListening,
    startListening,
    stopListening,
    lastCommand,
    voiceEnabled,
    toggleVoice,
    // Speech Synthesis
    isSpeaking,
    speak,
    currentAnnouncement,
    // Settings
    speechVolume,
    setSpeechVolume,
    speechPitch,
    setSpeechPitch,
    speechRate,
    setSpeechRate,
    // Navigation
    currentRoute,
    setCurrentRoute,
    announceRouteChange,
    announceAlert
  };

  return (
    <VoiceNavigationContext.Provider value={value}>
      {children}
    </VoiceNavigationContext.Provider>
  );
};

export default VoiceNavigationProvider;
