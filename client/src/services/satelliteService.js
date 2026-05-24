class SatelliteService {
  constructor() {
    this.baseUrl = process.env.REACT_APP_SATELLITE_API_URL || 'https://api.satellite-data.mock';
    this.apiKey = process.env.REACT_APP_SATELLITE_API_KEY || 'mock-key';
  }

  async fetchSatelliteImage(bounds, timestamp) {
    try {
      // Mock implementation - replace with actual NASA Earth Data API call
      const response = await fetch(`${this.baseUrl}/satellite/image`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          bounds,
          timestamp: timestamp || new Date().toISOString(),
          resolution: 'high',
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch satellite image');
      }

      return await response.json();
    } catch (error) {
      console.error('Satellite image fetch error:', error);
      return this.getMockSatelliteImage(bounds);
    }
  }

  getMockSatelliteImage(bounds) {
    return {
      url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
      timestamp: new Date().toISOString(),
      cloudCover: Math.random() * 100,
      resolution: 'high',
    };
  }

  async fetchThermalData(bounds) {
    try {
      const response = await fetch(`${this.baseUrl}/thermal/data`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({ bounds }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch thermal data');
      }

      return await response.json();
    } catch (error) {
      console.error('Thermal data fetch error:', error);
      return this.getMockThermalData(bounds);
    }
  }

  getMockThermalData(bounds) {
    const data = [];
    const points = 50;
    
    for (let i = 0; i < points; i++) {
      data.push({
        lat: bounds[0][0] + Math.random() * (bounds[1][0] - bounds[0][0]),
        lng: bounds[0][1] + Math.random() * (bounds[1][1] - bounds[0][1]),
        temperature: 20 + Math.random() * 20,
      });
    }

    return {
      points: data,
      timestamp: new Date().toISOString(),
      minTemp: 20,
      maxTemp: 40,
    };
  }

  async fetchVegetationIndex(bounds) {
    try {
      const response = await fetch(`${this.baseUrl}/vegetation/ndvi`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({ bounds }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch vegetation index');
      }

      return await response.json();
    } catch (error) {
      console.error('Vegetation index fetch error:', error);
      return this.getMockVegetationIndex(bounds);
    }
  }

  getMockVegetationIndex(bounds) {
    const data = [];
    const gridSize = 20;

    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        data.push({
          lat: bounds[0][0] + (i / gridSize) * (bounds[1][0] - bounds[0][0]),
          lng: bounds[0][1] + (j / gridSize) * (bounds[1][1] - bounds[0][1]),
          ndvi: Math.random() * 0.8,
        });
      }
    }

    return {
      data,
      timestamp: new Date().toISOString(),
      averageNDVI: 0.4,
    };
  }

  async fetchWaterLevels(region) {
    try {
      const response = await fetch(`${this.baseUrl}/water/levels`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({ region }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch water levels');
      }

      return await response.json();
    } catch (error) {
      console.error('Water levels fetch error:', error);
      return this.getMockWaterLevels(region);
    }
  }

  getMockWaterLevels(region) {
    return {
      region,
      currentLevel: Math.random() * 10,
      normalLevel: 5,
      floodThreshold: 8,
      trend: Math.random() > 0.5 ? 'rising' : 'falling',
      timestamp: new Date().toISOString(),
    };
  }

  async fetchCloudCover(bounds) {
    try {
      const response = await fetch(`${this.baseUrl}/weather/clouds`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({ bounds }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch cloud cover');
      }

      return await response.json();
    } catch (error) {
      console.error('Cloud cover fetch error:', error);
      return this.getMockCloudCover(bounds);
    }
  }

  getMockCloudCover(bounds) {
    return {
      bounds,
      cloudCover: Math.random() * 100,
      cloudType: ['cumulus', 'stratus', 'cumulonimbus', 'cirrus'][Math.floor(Math.random() * 4)],
      timestamp: new Date().toISOString(),
    };
  }
}

export default new SatelliteService();
