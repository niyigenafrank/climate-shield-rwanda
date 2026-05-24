class WebSocketService {
  constructor() {
    this.ws = null;
    this.reconnectInterval = 5000;
    this.maxReconnectAttempts = 10;
    this.reconnectAttempts = 0;
    this.listeners = new Map();
    this.isConnected = false;
    this.url = process.env.REACT_APP_WS_URL || 'ws://localhost:8080';
  }

  connect() {
    try {
      this.ws = new WebSocket(this.url);

      this.ws.onopen = () => {
        console.log('WebSocket connected');
        this.isConnected = true;
        this.reconnectAttempts = 0;
        this.emit('connected', { timestamp: new Date().toISOString() });
      };

      this.ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          this.handleMessage(data);
        } catch (error) {
          console.error('WebSocket message parse error:', error);
        }
      };

      this.ws.onerror = (error) => {
        console.error('WebSocket error:', error);
        this.emit('error', { error });
      };

      this.ws.onclose = () => {
        console.log('WebSocket disconnected');
        this.isConnected = false;
        this.emit('disconnected', { timestamp: new Date().toISOString() });
        this.attemptReconnect();
      };
    } catch (error) {
      console.error('WebSocket connection error:', error);
      this.attemptReconnect();
    }
  }

  attemptReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      console.log(`Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`);
      
      setTimeout(() => {
        this.connect();
      }, this.reconnectInterval);
    } else {
      console.error('Max reconnection attempts reached');
      this.emit('reconnectFailed', { attempts: this.reconnectAttempts });
    }
  }

  handleMessage(data) {
    const { type, payload } = data;

    switch (type) {
      case 'satellite_update':
        this.emit('satelliteUpdate', payload);
        break;
      case 'disaster_alert':
        this.emit('disasterAlert', payload);
        break;
      case 'weather_update':
        this.emit('weatherUpdate', payload);
        break;
      case 'flood_warning':
        this.emit('floodWarning', payload);
        break;
      case 'storm_tracking':
        this.emit('stormTracking', payload);
        break;
      case 'emergency_broadcast':
        this.emit('emergencyBroadcast', payload);
        break;
      default:
        this.emit(type, payload);
    }
  }

  send(type, payload) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      const message = JSON.stringify({ type, payload });
      this.ws.send(message);
    } else {
      console.warn('WebSocket not connected. Message not sent:', { type, payload });
    }
  }

  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event).push(callback);
  }

  off(event, callback) {
    if (this.listeners.has(event)) {
      const callbacks = this.listeners.get(event);
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    }
  }

  emit(event, data) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).forEach(callback => {
        try {
          callback(data);
        } catch (error) {
          console.error(`Error in ${event} listener:`, error);
        }
      });
    }
  }

  disconnect() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
      this.isConnected = false;
    }
  }

  getConnectionStatus() {
    return {
      connected: this.isConnected,
      readyState: this.ws ? this.ws.readyState : WebSocket.CLOSED,
      reconnectAttempts: this.reconnectAttempts,
    };
  }

  // Mock WebSocket for development
  startMockUpdates() {
    console.log('Starting mock WebSocket updates');
    this.isConnected = true;
    this.emit('connected', { timestamp: new Date().toISOString() });

    // Simulate satellite updates every 5 seconds
    setInterval(() => {
      this.emit('satelliteUpdate', {
        timestamp: new Date().toISOString(),
        data: this.generateMockSatelliteData(),
      });
    }, 5000);

    // Simulate disaster alerts randomly
    setInterval(() => {
      if (Math.random() > 0.7) {
        this.emit('disasterAlert', this.generateMockAlert());
      }
    }, 10000);
  }

  generateMockSatelliteData() {
    return {
      rainfall: {
        intensity: Math.random() * 50,
        trend: Math.random() > 0.5 ? 1 : -1,
      },
      windSpeed: {
        speed: Math.random() * 40,
        direction: Math.random() * 360,
      },
      temperature: 20 + Math.random() * 15,
    };
  }

  generateMockAlert() {
    const types = ['flood', 'storm', 'landslide', 'heatwave'];
    const type = types[Math.floor(Math.random() * types.length)];
    
    return {
      id: `alert-${Date.now()}`,
      type,
      severity: Math.random() > 0.5 ? 'high' : 'critical',
      timestamp: new Date().toISOString(),
      message: `Mock ${type} alert generated`,
    };
  }
}

export default new WebSocketService();
