import React, { useState } from 'react';

// Simple SVG icons to replace lucide-react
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

const VoiceAssistantPanel = ({ lang, setLang }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState(lang);

  const announcement = lang === 'rw' 
    ? 'Iburira. Imvura iraguka hafi y\'umwuzure. Kwerekeza mu bwiyunge buhagaze.'
    : 'Warning. Heavy flood detected nearby. Please move to the nearest safe shelter.';

  const languages = [
    { code: 'en', label: 'English', flag: '🇬🇧' },
    { code: 'rw', label: 'Kinyarwanda', flag: '🇷🇼' },
  ];

  const handlePlay = () => {
    setIsPlaying(!isPlaying);
    // In a real implementation, this would trigger text-to-speech
  };

  const handleLanguageChange = (code) => {
    setSelectedLanguage(code);
    setLang(code);
  };

  return (
    <div className="bg-gradient-to-br from-slate-900/95 to-slate-950/95 backdrop-blur-xl border border-slate-800/50 rounded-2xl p-5 shadow-2xl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="relative">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center border border-purple-500/30 shadow-lg shadow-purple-500/20">
            <Volume2 className="w-6 h-6 text-purple-400" />
          </div>
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-purple-500 rounded-full border-2 border-slate-900 animate-pulse shadow-lg shadow-purple-500/50"></div>
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">
            {lang === 'rw' ? 'Umufasha w\'ijwi' : 'Voice Assistant'}
          </h3>
          <p className="text-xs text-slate-400">
            {lang === 'rw' ? 'Ibikorwa by\'uburira' : 'Emergency announcements'}
          </p>
        </div>
      </div>

      {/* Warning Icon */}
      <div className="mb-4 p-4 rounded-xl bg-gradient-to-r from-red-500/20 to-orange-500/20 border border-red-500/30">
        <div className="flex items-center gap-3">
          <AlertTriangle className="w-8 h-8 text-red-400 animate-pulse" />
          <div>
            <p className="text-sm font-bold text-white">
              {lang === 'rw' ? 'Iburira ry\'uburira' : 'Emergency Alert'}
            </p>
            <p className="text-xs text-slate-400">
              {lang === 'rw' ? 'Imvura iraguka hafi y\'umwuzure' : 'Heavy flood detected nearby'}
            </p>
          </div>
        </div>
      </div>

      {/* Voice Waveform Animation */}
      <div className="mb-4 p-4 rounded-xl bg-slate-800/30 border border-slate-700/50">
        <div className="flex items-center justify-center gap-1 h-16">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className={`w-1 bg-purple-500 rounded-full transition-all ${
                isPlaying ? 'animate-pulse' : ''
              }`}
              style={{
                height: isPlaying ? `${20 + Math.random() * 40}px` : '8px',
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Announcement Text */}
      <div className="mb-4 p-3 rounded-xl bg-slate-800/30 border border-slate-700/50">
        <p className="text-sm text-slate-300 leading-relaxed">
          "{announcement}"
        </p>
      </div>

      {/* Language Switcher */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <Globe className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-semibold text-slate-400">
            {lang === 'rw' ? 'Ururimi:' : 'Language:'}
          </span>
        </div>
        <div className="flex gap-2">
          {languages.map((language) => (
            <button
              key={language.code}
              onClick={() => handleLanguageChange(language.code)}
              className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedLanguage === language.code
                  ? 'bg-purple-500/20 text-purple-400 border border-purple-500/50'
                  : 'bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:border-slate-600/50'
              } border`}
            >
              <span className="mr-1">{language.flag}</span>
              {language.label}
            </button>
          ))}
        </div>
      </div>

      {/* Play/Pause Button */}
      <button
        onClick={handlePlay}
        className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 hover:from-purple-500/30 hover:to-pink-500/30 border border-purple-500/30 text-purple-400 text-sm font-semibold transition-all hover:shadow-lg hover:shadow-purple-500/20"
      >
        {isPlaying ? (
          <>
            <Pause className="w-4 h-4" />
            {lang === 'rw' ? 'Hagarika' : 'Pause'}
          </>
        ) : (
          <>
            <Play className="w-4 h-4" />
            {lang === 'rw' ? 'Tangira' : 'Play Announcement'}
          </>
        )}
      </button>
    </div>
  );
};

export default VoiceAssistantPanel;
