import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { useVoiceNavigation } from '../context/VoiceNavigationContext';

// Simple SVG icons
const Home = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
    <polyline points="9 22 9 12 15 12 15 22"></polyline>
  </svg>
);

const Navigation = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
  </svg>
);

const MessageSquare = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
  </svg>
);

const X = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const NearbySheltersPanelNew = ({ lang }) => {
  const { shelters, handleShelterSelect, addActivityLog } = useDashboard();
  const { speak } = useVoiceNavigation();
  
  const [selectedShelter, setSelectedShelter] = useState(null);
  const [showMessageForm, setShowMessageForm] = useState(false);
  const [messageText, setMessageText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [sentMessages, setSentMessages] = useState({});
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const getCapacityColor = (capacity) => {
    const percentage = (capacity.filled / capacity.total) * 100;
    if (percentage > 80) return 'text-red-400';
    if (percentage > 60) return 'text-yellow-400';
    return 'text-emerald-400';
  };

  const getCapacityBarColor = (capacity) => {
    const percentage = (capacity.filled / capacity.total) * 100;
    if (percentage > 80) return 'bg-red-500';
    if (percentage > 60) return 'bg-yellow-500';
    return 'bg-emerald-500';
  };

  const handleSendMessage = (shelter) => {
    setSelectedShelter(shelter);
    setShowMessageForm(true);
    speak(`Opening message form for ${shelter.name}`);
  };

  const handleSubmitMessage = (e) => {
    e.preventDefault();
    
    if (!messageText.trim()) {
      speak('Please enter a message');
      return;
    }

    setIsSending(true);

    // Simulate message dispatch
    setTimeout(() => {
      setSentMessages(prev => ({
        ...prev,
        [selectedShelter.id]: {
          message: messageText,
          timestamp: new Date().toLocaleTimeString()
        }
      }));
      
      setIsSending(false);
      setMessageText('');
      setShowMessageForm(false);
      setSelectedShelter(null);
      
      // Show toast
      setToastMessage(`Message sent to ${selectedShelter.name}`);
      setShowToast(true);
      
      // Add to activity feed
      addActivityLog({
        type: 'system',
        message: `Message sent to ${selectedShelter.name}: "${messageText}"`
      });
      
      speak('Message sent successfully');
      
      // Hide toast after delay
      setTimeout(() => setShowToast(false), 3000);
    }, 1500);
  };

  const handleGetDirections = (shelter) => {
    handleShelterSelect(shelter);
    speak(`Getting directions to ${shelter.name}`);
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-4">
      <div className="flex items-center gap-2 mb-4">
        <Home className="w-5 h-5 text-emerald-400" />
        <h3 className="text-sm font-semibold text-white">Nearby Shelters</h3>
      </div>

      <div className="space-y-3">
        {shelters.map((shelter) => (
          <div
            key={shelter.id}
            className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-3 hover:border-emerald-500/50 transition-all"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white mb-1 truncate">{shelter.name}</p>
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                  <span>{shelter.distance}</span>
                  <span className="text-slate-600">•</span>
                  <span className={getCapacityColor(shelter.capacity)}>{shelter.capacity.filled}/{shelter.capacity.total}</span>
                </div>
                {/* Capacity Progress Bar */}
                <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all ${getCapacityBarColor(shelter.capacity)}`}
                    style={{ width: `${(shelter.capacity.filled / shelter.capacity.total) * 100}%` }}
                  />
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button 
                  onClick={() => handleSendMessage(shelter)}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                    sentMessages[shelter.id]
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50'
                      : 'bg-blue-600/20 text-blue-400 border border-blue-500/50 hover:bg-blue-600/30'
                  }`}
                  title={sentMessages[shelter.id] ? 'Message Sent' : 'Send Message'}
                  aria-label={sentMessages[shelter.id] ? `Message sent to ${shelter.name}` : `Send message to ${shelter.name}`}
                >
                  <MessageSquare className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => handleGetDirections(shelter)}
                  className="w-8 h-8 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/50 flex items-center justify-center transition-all"
                  title="Get Directions"
                  aria-label={`Get directions to ${shelter.name}`}
                >
                  <Navigation className="w-4 h-4" />
                </button>
              </div>
            </div>
            {/* Message Status */}
            {sentMessages[shelter.id] && (
              <div className="mt-2 pt-2 border-t border-slate-700/50">
                <p className="text-[10px] text-emerald-400">
                  ✓ Sent at {sentMessages[shelter.id].timestamp}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Message Form Modal */}
      {showMessageForm && selectedShelter && (
        <div 
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="message-form-title"
        >
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md">
            <div className="p-4 border-b border-slate-700">
              <div className="flex items-center justify-between">
                <h3 id="message-form-title" className="text-lg font-semibold text-white">
                  Send Message to {selectedShelter.name}
                </h3>
                <button
                  onClick={() => {
                    setShowMessageForm(false);
                    setSelectedShelter(null);
                    setMessageText('');
                  }}
                  className="p-2 rounded-lg hover:bg-slate-800 transition-colors text-slate-400 hover:text-white"
                  aria-label="Close message form"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <form onSubmit={handleSubmitMessage} className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2" htmlFor="message-text">
                  Your Message
                </label>
                <textarea
                  id="message-text"
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Requesting family space allocation..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-600 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors resize-none"
                  aria-required="true"
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowMessageForm(false);
                    setSelectedShelter(null);
                    setMessageText('');
                  }}
                  className="flex-1 px-4 py-3 rounded-lg bg-slate-800 border border-slate-600 hover:border-slate-500 text-slate-300 hover:text-white transition-colors font-medium"
                  aria-label="Cancel message"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSending}
                  className="flex-1 px-4 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Send message"
                >
                  {isSending ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {showToast && (
        <div 
          className="fixed bottom-4 right-4 bg-emerald-500 text-white px-4 py-3 rounded-lg shadow-lg z-50 animate-pulse"
          role="alert"
          aria-live="polite"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
};

export default NearbySheltersPanelNew;
