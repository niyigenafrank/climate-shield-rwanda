import { useState, useEffect, useRef } from "react";

/**
 * Family Safety Network Component
 * 
 * A comprehensive emergency management system for citizens to:
 * - Manage trusted emergency contacts
 * - Activate emergency SOS mode
 * - Update survival status
 * - Track GPS location
 * - Receive voice navigation guidance
 */

const FamilySafetyNetwork = () => {
  // ==================== CONTACT MANAGEMENT STATE ====================
  const [contacts, setContacts] = useState(() => {
    // Load contacts from localStorage on component mount
    const saved = localStorage.getItem("familySafetyContacts");
    return saved ? JSON.parse(saved) : [];
  });
  
  const [newContact, setNewContact] = useState({ name: "", phone: "", relationship: "" });
  const [showAddForm, setShowAddForm] = useState(false);

  // ==================== EMERGENCY MODE STATE ====================
  const [emergencyMode, setEmergencyMode] = useState(false);
  const [sosSending, setSosSending] = useState(false);
  const [currentStatus, setCurrentStatus] = useState(null);
  const [location, setLocation] = useState({ latitude: null, longitude: null, error: null });
  const [aiRoute, setAiRoute] = useState(null);

  // ==================== ACTIVITY FEED STATE ====================
  const [activityFeed, setActivityFeed] = useState([
    { id: 1, message: "System initialized. Ready for emergency.", time: new Date().toLocaleTimeString(), type: "system" }
  ]);

  // ==================== SPEECH SYNTHESIS REF ====================
  const speechSynthRef = useRef(null);
  const locationWatchIdRef = useRef(null);

  // ==================== LOCALSTORAGE PERSISTENCE ====================
  useEffect(() => {
    localStorage.setItem("familySafetyContacts", JSON.stringify(contacts));
  }, [contacts]);

  // ==================== GEOLOCATION API INTEGRATION ====================
  /**
   * useEffect hook to handle GPS geolocation when emergency mode is activated.
   * This demonstrates proper React lifecycle management for browser APIs:
   * - Starts tracking when emergencyMode becomes true
   * - Cleans up the watchPosition when emergencyMode becomes false or component unmounts
   */
  useEffect(() => {
    if (emergencyMode) {
      // Check if geolocation is supported by the browser
      if (!navigator.geolocation) {
        setLocation(prev => ({ ...prev, error: "Geolocation not supported by browser" }));
        return;
      }

      // Start watching position updates continuously
      // watchPosition provides real-time updates as the user moves
      locationWatchIdRef.current = navigator.geolocation.watchPosition(
        // Success callback - called when position is successfully obtained
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            error: null
          });
          
          // Add location update to activity feed
          addActivityFeed(`Location updated: ${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`, "location");
        },
        // Error callback - handles permission denied, timeout, etc.
        (error) => {
          let errorMessage = "Unable to retrieve location";
          switch (error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = "Location permission denied";
              break;
            case error.POSITION_UNAVAILABLE:
              errorMessage = "Location information unavailable";
              break;
            case error.TIMEOUT:
              errorMessage = "Location request timed out";
              break;
          }
          setLocation(prev => ({ ...prev, error: errorMessage }));
          addActivityFeed(`Location error: ${errorMessage}`, "error");
        },
        // Position options - configure accuracy and update frequency
        {
          enableHighAccuracy: true,  // Request high accuracy GPS
          timeout: 10000,            // 10 second timeout
          maximumAge: 0              // Don't use cached position
        }
      );
    } else {
      // Clean up: stop watching position when emergency mode is deactivated
      if (locationWatchIdRef.current !== null) {
        navigator.geolocation.clearWatch(locationWatchIdRef.current);
        locationWatchIdRef.current = null;
      }
    }

    // Cleanup function - runs when component unmounts
    return () => {
      if (locationWatchIdRef.current !== null) {
        navigator.geolocation.clearWatch(locationWatchIdRef.current);
      }
    };
  }, [emergencyMode]);

  // ==================== WEB SPEECH API INTEGRATION ====================
  /**
   * Initialize speech synthesis on component mount
   * This ensures the speech API is ready when needed
   */
  useEffect(() => {
    if ("speechSynthesis" in window) {
      speechSynthRef.current = window.speechSynthesis;
    }
  }, []);

  /**
   * Text-to-Speech function using Web Speech API
   * @param {string} text - The text to be spoken
   * @param {Object} options - Optional speech parameters
   */
  const speak = (text, options = {}) => {
    if (!speechSynthRef.current) {
      console.warn("Speech synthesis not supported");
      return;
    }

    // Cancel any ongoing speech
    speechSynthRef.current.cancel();

    // Create a new SpeechSynthesisUtterance
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Configure speech options
    utterance.rate = options.rate || 1;        // Speech rate (0.1 to 10)
    utterance.pitch = options.pitch || 1;      // Speech pitch (0 to 2)
    utterance.volume = options.volume || 1;   // Speech volume (0 to 1)
    utterance.lang = options.lang || "en-US";  // Language

    // Speak the text
    speechSynthRef.current.speak(utterance);
  };

  // ==================== MOCK AI ROUTE CALCULATION ====================
  /**
   * Simulates AI-powered route calculation to nearest safe zone
   * In a real implementation, this would call a backend AI service
   * @param {Object} userLocation - Object with latitude and longitude
   */
  const calculateAIRoute = (userLocation) => {
    if (!userLocation.latitude || !userLocation.longitude) {
      return null;
    }

    // Mock AI route calculation with realistic-looking data
    const mockRoutes = [
      {
        destination: "Kigali Heights Safe Zone",
        distance: "2.3 km",
        estimatedTime: "8 minutes",
        directions: [
          "Head north on main road",
          "Turn right at the market",
          "Continue straight for 1.5 km",
          "Safe zone will be on your left"
        ],
        safetyScore: 95
      },
      {
        destination: "Muhazi Emergency Shelter",
        distance: "3.1 km",
        estimatedTime: "12 minutes",
        directions: [
          "Head east toward the highway",
          "Follow highway signs for Muhazi",
          "Take exit 4 toward shelter",
          "Shelter is 500 meters ahead"
        ],
        safetyScore: 88
      }
    ];

    // Simulate API delay
    setTimeout(() => {
      const selectedRoute = mockRoutes[Math.floor(Math.random() * mockRoutes.length)];
      setAiRoute(selectedRoute);
      addActivityFeed(`AI Route calculated: ${selectedRoute.destination}`, "route");
      
      // Speak the route information
      speak(`Emergency route calculated. Proceed to ${selectedRoute.destination}. Distance: ${selectedRoute.distance}. Estimated time: ${selectedRoute.estimatedTime}.`);
    }, 1500);
  };

  // ==================== ACTIVITY FEED MANAGEMENT ====================
  const addActivityFeed = (message, type = "info") => {
    const newEntry = {
      id: Date.now(),
      message,
      time: new Date().toLocaleTimeString(),
      type
    };
    setActivityFeed(prev => [newEntry, ...prev].slice(0, 10)); // Keep only last 10 entries
  };

  // ==================== CONTACT MANAGEMENT FUNCTIONS ====================
  const handleAddContact = (e) => {
    e.preventDefault();
    if (newContact.name && newContact.phone && newContact.relationship) {
      const contact = {
        id: Date.now(),
        ...newContact
      };
      setContacts(prev => [...prev, contact]);
      setNewContact({ name: "", phone: "", relationship: "" });
      setShowAddForm(false);
      addActivityFeed(`Added contact: ${newContact.name} (${newContact.relationship})`, "contact");
    }
  };

  const handleDeleteContact = (id) => {
    const contact = contacts.find(c => c.id === id);
    setContacts(prev => prev.filter(c => c.id !== id));
    addActivityFeed(`Removed contact: ${contact?.name}`, "contact");
  };

  // ==================== EMERGENCY MODE FUNCTIONS ====================
  const toggleEmergencyMode = () => {
    const newMode = !emergencyMode;
    setEmergencyMode(newMode);
    
    if (newMode) {
      // Activating emergency mode
      setSosSending(true);
      addActivityFeed("🚨 EMERGENCY MODE ACTIVATED", "emergency");
      
      // Simulate SOS sending process
      setTimeout(() => {
        setSosSending(false);
        addActivityFeed("SOS alert sent to all emergency contacts", "emergency");
        
        // Notify contacts via speech
        speak("Emergency mode activated. SOS alert sent to your emergency contacts. Stay calm and follow safety instructions.");
        
        // Calculate AI route if location is available
        if (location.latitude && location.longitude) {
          calculateAIRoute(location);
        }
      }, 3000);
    } else {
      // Deactivating emergency mode
      addActivityFeed("Emergency mode deactivated", "system");
      setCurrentStatus(null);
      setAiRoute(null);
      speak("Emergency mode deactivated. Stay safe.");
    }
  };

  const handleStatusUpdate = (status, label) => {
    setCurrentStatus(status);
    addActivityFeed(`Status updated: ${label}`, "status");
    
    // Speak the status update
    speak(`Your status has been updated to: ${label}. ${getSafetyMessage(status)}`);
    
    // Calculate route if moving to shelter
    if (status === "moving" && location.latitude && location.longitude) {
      calculateAIRoute(location);
    }
  };

  const getSafetyMessage = (status) => {
    switch (status) {
      case "danger":
        return "Help is on the way. Stay where you are if safe, or move to higher ground.";
      case "moving":
        return "Follow the recommended route to the nearest safe zone.";
      case "safe":
        return "Stay at the shelter until authorities declare it safe to leave.";
      default:
        return "";
    }
  };

  // ==================== RENDER ====================
  return (
    <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <span className="text-2xl">🛡️</span>
          Family Safety Network
        </h2>
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${emergencyMode ? "bg-red-500 animate-pulse" : "bg-gray-500"}`} />
          <span className="text-xs text-gray-400">
            {emergencyMode ? "Emergency Active" : "Normal Mode"}
          </span>
        </div>
      </div>

      {/* ==================== CONTACT MANAGEMENT SECTION ==================== */}
      {!emergencyMode && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-300">Emergency Contacts</h3>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="text-xs bg-emerald-500/20 text-emerald-400 px-3 py-1.5 rounded-lg hover:bg-emerald-500/30 transition-all"
            >
              {showAddForm ? "Cancel" : "+ Add Contact"}
            </button>
          </div>

          {/* Add Contact Form */}
          {showAddForm && (
            <form onSubmit={handleAddContact} className="bg-gray-800/50 rounded-lg p-4 space-y-3">
              <input
                type="text"
                placeholder="Name"
                value={newContact.name}
                onChange={(e) => setNewContact(prev => ({ ...prev, name: e.target.value }))}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-emerald-500"
                required
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={newContact.phone}
                onChange={(e) => setNewContact(prev => ({ ...prev, phone: e.target.value }))}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-emerald-500"
                required
              />
              <select
                value={newContact.relationship}
                onChange={(e) => setNewContact(prev => ({ ...prev, relationship: e.target.value }))}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                required
              >
                <option value="">Select Relationship</option>
                <option value="Parent">Parent</option>
                <option value="Sibling">Sibling</option>
                <option value="Spouse">Spouse</option>
                <option value="Child">Child</option>
                <option value="Friend">Friend</option>
                <option value="Neighbor">Neighbor</option>
                <option value="Other">Other</option>
              </select>
              <button
                type="submit"
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-2 rounded-lg text-sm transition-all"
              >
                Add Contact
              </button>
            </form>
          )}

          {/* Contacts List */}
          <div className="space-y-2">
            {contacts.length === 0 ? (
              <p className="text-xs text-gray-500 text-center py-4">
                No emergency contacts added. Add trusted family members and friends.
              </p>
            ) : (
              contacts.map((contact) => (
                <div
                  key={contact.id}
                  className="flex items-center justify-between bg-gray-800/30 rounded-lg p-3 border border-gray-700/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold">
                      {contact.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{contact.name}</p>
                      <p className="text-xs text-gray-400">{contact.relationship} · {contact.phone}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteContact(contact.id)}
                    className="text-red-400 hover:text-red-300 text-sm px-2 py-1 rounded hover:bg-red-500/10 transition-all"
                  >
                    Remove
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ==================== EMERGENCY MODE SECTION ==================== */}
      <div className="space-y-4">
        {/* Emergency Mode Toggle */}
        <button
          onClick={toggleEmergencyMode}
          className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
            emergencyMode
              ? "bg-red-500/20 border-2 border-red-500 text-red-400 hover:bg-red-500/30"
              : "bg-emerald-500/20 border-2 border-emerald-500 text-emerald-400 hover:bg-emerald-500/30"
          }`}
        >
          {sosSending ? (
            <span className="flex items-center justify-center gap-2">
              <span className="animate-spin">🔄</span>
              SOS Sending...
            </span>
          ) : emergencyMode ? (
            "🚨 DEACTIVATE EMERGENCY MODE"
          ) : (
            "🆘 ACTIVATE EMERGENCY MODE"
          )}
        </button>

        {/* Emergency Mode Active UI */}
        {emergencyMode && (
          <div className="space-y-4 animate-slide-in">
            {/* GPS Location Display */}
            <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
              <h4 className="text-xs font-bold text-gray-400 mb-2 flex items-center gap-2">
                <span>📍</span> YOUR LOCATION
              </h4>
              {location.error ? (
                <p className="text-xs text-red-400">{location.error}</p>
              ) : location.latitude && location.longitude ? (
                <div className="space-y-1">
                  <p className="text-sm font-mono text-emerald-400">
                    Lat: {location.latitude.toFixed(6)}
                  </p>
                  <p className="text-sm font-mono text-emerald-400">
                    Lng: {location.longitude.toFixed(6)}
                  </p>
                  <button
                    onClick={() => speak(`Your current location is ${location.latitude.toFixed(4)} degrees latitude, ${location.longitude.toFixed(4)} degrees longitude.`)}
                    className="mt-2 text-xs text-gray-400 hover:text-white flex items-center gap-1"
                  >
                    🔊 Read coordinates
                  </button>
                </div>
              ) : (
                <p className="text-xs text-gray-500">Acquiring GPS signal...</p>
              )}
            </div>

            {/* Survival Status Buttons */}
            <div>
              <h4 className="text-xs font-bold text-gray-400 mb-3">UPDATE YOUR STATUS</h4>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => handleStatusUpdate("danger", "In Danger")}
                  className={`py-3 rounded-lg text-xs font-bold transition-all ${
                    currentStatus === "danger"
                      ? "bg-red-500 text-white"
                      : "bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/30"
                  }`}
                >
                  ⚠️ In Danger
                </button>
                <button
                  onClick={() => handleStatusUpdate("moving", "Moving to Shelter")}
                  className={`py-3 rounded-lg text-xs font-bold transition-all ${
                    currentStatus === "moving"
                      ? "bg-yellow-500 text-black"
                      : "bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30 border border-yellow-500/30"
                  }`}
                >
                  🚶 Moving
                </button>
                <button
                  onClick={() => handleStatusUpdate("safe", "Safe at Shelter")}
                  className={`py-3 rounded-lg text-xs font-bold transition-all ${
                    currentStatus === "safe"
                      ? "bg-emerald-500 text-black"
                      : "bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 border border-emerald-500/30"
                  }`}
                >
                  ✅ Safe
                </button>
              </div>
            </div>

            {/* AI Route Display */}
            {aiRoute && (
              <div className="bg-blue-500/10 rounded-lg p-4 border border-blue-500/30">
                <h4 className="text-xs font-bold text-blue-400 mb-2 flex items-center gap-2">
                  <span>🤖</span> AI RECOMMENDED ROUTE
                </h4>
                <div className="space-y-2">
                  <p className="text-sm font-bold text-white">{aiRoute.destination}</p>
                  <div className="flex items-center gap-4 text-xs text-gray-400">
                    <span>📏 {aiRoute.distance}</span>
                    <span>⏱️ {aiRoute.estimatedTime}</span>
                    <span>🛡️ Safety: {aiRoute.safetyScore}%</span>
                  </div>
                  <div className="mt-2 space-y-1">
                    {aiRoute.directions.map((dir, i) => (
                      <p key={i} className="text-xs text-gray-300">
                        {i + 1}. {dir}
                      </p>
                    ))}
                  </div>
                  <button
                    onClick={() => speak(aiRoute.directions.join(". "))}
                    className="mt-2 text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1"
                  >
                    🔊 Read directions
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ==================== ACTIVITY FEED ==================== */}
      <div className="bg-gray-800/30 rounded-lg p-4 border border-gray-700/50">
        <h4 className="text-xs font-bold text-gray-400 mb-3 flex items-center gap-2">
          <span>📡</span> ACTIVITY FEED
        </h4>
        <div className="space-y-2 max-h-40 overflow-y-auto">
          {activityFeed.map((activity) => (
            <div key={activity.id} className="text-xs border-l-2 pl-3 py-1">
              <div className={`font-medium ${
                activity.type === "emergency" ? "text-red-400" :
                activity.type === "status" ? "text-yellow-400" :
                activity.type === "route" ? "text-blue-400" :
                activity.type === "location" ? "text-emerald-400" :
                activity.type === "contact" ? "text-purple-400" :
                "text-gray-300"
              }`}>
                {activity.message}
              </div>
              <div className="text-[10px] text-gray-500">{activity.time}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FamilySafetyNetwork;
