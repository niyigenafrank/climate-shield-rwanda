class WeatherService {
  constructor() {
    this.baseUrl = process.env.REACT_APP_WEATHER_API_URL || 'https://api.openweathermap.org/data/2.5';
    this.apiKey = process.env.REACT_APP_WEATHER_API_KEY || 'mock-key';
  }

  async getCurrentWeather(lat, lng) {
    try {
      const response = await fetch(
        `${this.baseUrl}/weather?lat=${lat}&lon=${lng}&appid=${this.apiKey}&units=metric`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch current weather');
      }

      return await response.json();
    } catch (error) {
      console.error('Current weather fetch error:', error);
      return this.getMockCurrentWeather(lat, lng);
    }
  }

  getMockCurrentWeather(lat, lng) {
    return {
      coord: { lat, lon: lng },
      weather: [
        {
          id: 800,
          main: 'Clear',
          description: 'clear sky',
          icon: '01d',
        },
      ],
      main: {
        temp: 20 + Math.random() * 15,
        feels_like: 18 + Math.random() * 15,
        temp_min: 15 + Math.random() * 10,
        temp_max: 25 + Math.random() * 15,
        pressure: 1013 + Math.random() * 20,
        humidity: 50 + Math.random() * 40,
      },
      visibility: 10000,
      wind: {
        speed: 5 + Math.random() * 20,
        deg: Math.random() * 360,
      },
      clouds: {
        all: Math.random() * 100,
      },
      dt: Date.now(),
      sys: {
        country: 'RW',
        sunrise: Date.now() - 3600000 * 6,
        sunset: Date.now() + 3600000 * 6,
      },
      timezone: 7200,
      id: 1,
      name: 'Rwanda',
      cod: 200,
    };
  }

  async getForecast(lat, lng, days = 5) {
    try {
      const response = await fetch(
        `${this.baseUrl}/forecast?lat=${lat}&lon=${lng}&appid=${this.apiKey}&units=metric&cnt=${days * 8}`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch forecast');
      }

      return await response.json();
    } catch (error) {
      console.error('Forecast fetch error:', error);
      return this.getMockForecast(lat, lng, days);
    }
  }

  getMockForecast(lat, lng, days) {
    const forecast = {
      cod: '200',
      message: 0,
      cnt: days * 8,
      list: [],
      city: {
        id: 1,
        name: 'Rwanda',
        coord: { lat, lon: lng },
        country: 'RW',
        population: 1000000,
        timezone: 7200,
        sunrise: Date.now() - 3600000 * 6,
        sunset: Date.now() + 3600000 * 6,
      },
    };

    for (let i = 0; i < days * 8; i++) {
      forecast.list.push({
        dt: Date.now() + i * 3600000 * 3,
        main: {
          temp: 20 + Math.random() * 15,
          feels_like: 18 + Math.random() * 15,
          temp_min: 15 + Math.random() * 10,
          temp_max: 25 + Math.random() * 15,
          pressure: 1013 + Math.random() * 20,
          humidity: 50 + Math.random() * 40,
        },
        weather: [
          {
            id: [200, 300, 500, 600, 800][Math.floor(Math.random() * 5)],
            main: ['Rain', 'Drizzle', 'Rain', 'Snow', 'Clear'][Math.floor(Math.random() * 5)],
            description: ['light rain', 'light intensity drizzle', 'moderate rain', 'light snow', 'clear sky'][Math.floor(Math.random() * 5)],
            icon: '10d',
          },
        ],
        clouds: { all: Math.random() * 100 },
        wind: {
          speed: 5 + Math.random() * 20,
          deg: Math.random() * 360,
        },
        visibility: 10000,
        pop: Math.random(),
        dt_txt: new Date(Date.now() + i * 3600000 * 3).toISOString(),
      });
    }

    return forecast;
  }

  async getWeatherAlerts(region) {
    try {
      const response = await fetch(
        `${this.baseUrl}/onecall?lat=${region.lat}&lon=${region.lng}&appid=${this.apiKey}&exclude=current,minutely,hourly,daily`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch weather alerts');
      }

      return await response.json();
    } catch (error) {
      console.error('Weather alerts fetch error:', error);
      return this.getMockWeatherAlerts(region);
    }
  }

  getMockWeatherAlerts(region) {
    const alerts = [];
    
    if (Math.random() > 0.7) {
      alerts.push({
        sender_name: 'National Weather Service',
        event: ['Flood Warning', 'Storm Warning', 'Heat Advisory'][Math.floor(Math.random() * 3)],
        start: Date.now(),
        end: Date.now() + 86400000,
        description: 'Severe weather conditions expected',
        tags: ['Flood', 'Storm', 'Heat'],
      });
    }

    return { alerts };
  }

  async getRadarData(bounds) {
    try {
      const response = await fetch(`${this.baseUrl}/radar`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ bounds }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch radar data');
      }

      return await response.json();
    } catch (error) {
      console.error('Radar data fetch error:', error);
      return this.getMockRadarData(bounds);
    }
  }

  getMockRadarData(bounds) {
    const radarData = {
      timestamp: new Date().toISOString(),
      bounds,
      precipitation: [],
    };

    const points = 100;
    for (let i = 0; i < points; i++) {
      radarData.precipitation.push({
        lat: bounds[0][0] + Math.random() * (bounds[1][0] - bounds[0][0]),
        lng: bounds[0][1] + Math.random() * (bounds[1][1] - bounds[0][1]),
        intensity: Math.random() * 100,
        type: Math.random() > 0.8 ? 'snow' : 'rain',
      });
    }

    return radarData;
  }

  async getUVIndex(lat, lng) {
    try {
      const response = await fetch(
        `${this.baseUrl}/uvi?lat=${lat}&lon=${lng}&appid=${this.apiKey}`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch UV index');
      }

      return await response.json();
    } catch (error) {
      console.error('UV index fetch error:', error);
      return this.getMockUVIndex(lat, lng);
    }
  }

  getMockUVIndex(lat, lng) {
    return {
      lat,
      lon: lng,
      date: Date.now(),
      value: Math.random() * 11,
    };
  }

  async getAirQuality(lat, lng) {
    try {
      const response = await fetch(
        `${this.baseUrl}/air_pollution?lat=${lat}&lon=${lng}&appid=${this.apiKey}`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch air quality');
      }

      return await response.json();
    } catch (error) {
      console.error('Air quality fetch error:', error);
      return this.getMockAirQuality(lat, lng);
    }
  }

  getMockAirQuality(lat, lng) {
    return {
      coord: { lat, lon: lng },
      list: [
        {
          main: {
            aqi: Math.floor(Math.random() * 5),
          },
          components: {
            co: Math.random() * 1000,
            no: Math.random() * 100,
            no2: Math.random() * 100,
            o3: Math.random() * 200,
            so2: Math.random() * 100,
            pm2_5: Math.random() * 50,
            pm10: Math.random() * 100,
            nh3: Math.random() * 100,
          },
          dt: Date.now(),
        },
      ],
    };
  }

  calculateHeatIndex(temperature, humidity) {
    const T = temperature;
    const RH = humidity;

    if (T < 27 || RH < 40) {
      return T;
    }

    const HI =
      -8.78469475556 +
      1.61139411 * T +
      2.33854883889 * RH -
      0.14611605 * T * RH -
      0.012308094 * T * T -
      0.0164248277778 * RH * RH +
      0.002211732 * T * T * RH +
      0.00072546 * T * RH * RH -
      0.000003582 * T * T * RH * RH;

    return Math.round(HI);
  }

  calculateWindChill(temperature, windSpeed) {
    const T = temperature;
    const V = windSpeed;

    if (T > 10 || V < 4.8) {
      return T;
    }

    const WC = 13.12 + 0.6215 * T - 11.37 * Math.pow(V, 0.16) + 0.3965 * T * Math.pow(V, 0.16);

    return Math.round(WC);
  }

  getWeatherCondition(code) {
    const conditions = {
      200: 'Thunderstorm with light rain',
      201: 'Thunderstorm with rain',
      202: 'Thunderstorm with heavy rain',
      210: 'Light thunderstorm',
      211: 'Thunderstorm',
      212: 'Heavy thunderstorm',
      221: 'Ragged thunderstorm',
      230: 'Thunderstorm with light drizzle',
      231: 'Thunderstorm with drizzle',
      232: 'Thunderstorm with heavy drizzle',
      300: 'Light intensity drizzle',
      301: 'Drizzle',
      302: 'Heavy intensity drizzle',
      310: 'Light intensity drizzle rain',
      311: 'Drizzle rain',
      312: 'Heavy intensity drizzle rain',
      313: 'Shower rain and drizzle',
      314: 'Heavy shower rain and drizzle',
      321: 'Shower drizzle',
      500: 'Light rain',
      501: 'Moderate rain',
      502: 'Heavy intensity rain',
      503: 'Very heavy rain',
      504: 'Extreme rain',
      511: 'Freezing rain',
      520: 'Light intensity shower rain',
      521: 'Shower rain',
      522: 'Heavy intensity shower rain',
      531: 'Ragged shower rain',
      600: 'Light snow',
      601: 'Snow',
      602: 'Heavy snow',
      611: 'Sleet',
      612: 'Shower sleet',
      615: 'Light rain and snow',
      616: 'Rain and snow',
      620: 'Light shower snow',
      621: 'Shower snow',
      622: 'Heavy shower snow',
      701: 'Mist',
      711: 'Smoke',
      721: 'Haze',
      731: 'Sand/Dust',
      741: 'Fog',
      751: 'Sand',
      761: 'Dust',
      762: 'Volcanic ash',
      771: 'Squalls',
      781: 'Tornado',
      800: 'Clear sky',
      801: 'Few clouds',
      802: 'Scattered clouds',
      803: 'Broken clouds',
      804: 'Overcast clouds',
    };

    return conditions[code] || 'Unknown';
  }
}

export default new WeatherService();
