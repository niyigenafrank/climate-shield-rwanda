class DisasterAnalysisService {
  constructor() {
    this.riskThresholds = {
      flood: {
        low: 30,
        medium: 50,
        high: 70,
        critical: 90,
      },
      storm: {
        low: 20,
        medium: 30,
        high: 40,
        critical: 50,
      },
      landslide: {
        low: 40,
        medium: 60,
        high: 75,
        critical: 85,
      },
    };
  }

  analyzeFloodRisk(rainfallData, terrainData) {
    const riskScore = this.calculateFloodScore(rainfallData, terrainData);
    const severity = this.determineSeverity(riskScore, 'flood');
    
    return {
      riskScore,
      severity,
      affectedAreas: this.predictFloodAreas(rainfallData, terrainData),
      evacuationNeeded: severity === 'critical' || severity === 'high',
      estimatedImpact: this.estimateFloodImpact(riskScore),
    };
  }

  calculateFloodScore(rainfall, terrain) {
    const rainfallFactor = (rainfall.intensity / 50) * 50;
    const terrainFactor = terrain ? (terrain.slope / 90) * 30 : 20;
    const saturationFactor = rainfall.trend > 0 ? 20 : 0;
    
    return rainfallFactor + terrainFactor + saturationFactor;
  }

  predictFloodAreas(rainfall, terrain) {
    const areas = [];
    const provinces = Object.keys(rainfall);
    
    provinces.forEach(province => {
      if (rainfall[province].intensity > this.riskThresholds.flood.medium) {
        areas.push({
          province,
          probability: (rainfall[province].intensity / 50) * 100,
          expectedDepth: rainfall[province].intensity * 0.5,
        });
      }
    });
    
    return areas;
  }

  estimateFloodImpact(riskScore) {
    if (riskScore < 30) return 'minimal';
    if (riskScore < 50) return 'minor';
    if (riskScore < 70) return 'moderate';
    if (riskScore < 90) return 'major';
    return 'catastrophic';
  }

  analyzeStormRisk(windData, pressureData) {
    const riskScore = this.calculateStormScore(windData, pressureData);
    const severity = this.determineSeverity(riskScore, 'storm');
    const trajectory = this.predictStormTrajectory(windData);
    
    return {
      riskScore,
      severity,
      trajectory,
      windSpeed: windData.speed,
      expectedDuration: this.estimateStormDuration(riskScore),
      structuralDamageRisk: this.assessStructuralDamageRisk(windData),
    };
  }

  calculateStormScore(wind, pressure) {
    const windFactor = (wind.speed / 60) * 60;
    const pressureFactor = pressure ? ((1013 - pressure.pressure) / 50) * 40 : 0;
    
    return windFactor + pressureFactor;
  }

  predictStormTrajectory(windData) {
    const direction = windData.direction || 0;
    const speed = windData.movementSpeed || 20;
    
    return {
      currentDirection: direction,
      predictedPath: this.calculateStormPath(direction, speed),
      confidence: 0.75,
    };
  }

  calculateStormPath(direction, speed) {
    const path = [];
    const steps = 12; // 12-hour prediction
    
    for (let i = 1; i <= steps; i++) {
      const distance = speed * i;
      const angle = (direction * Math.PI) / 180;
      
      path.push({
        hour: i,
        distance: distance,
        latOffset: Math.sin(angle) * distance * 0.01,
        lngOffset: Math.cos(angle) * distance * 0.01,
      });
    }
    
    return path;
  }

  estimateStormDuration(riskScore) {
    if (riskScore < 30) return '2-4 hours';
    if (riskScore < 50) return '4-8 hours';
    if (riskScore < 70) return '8-12 hours';
    return '12-24 hours';
  }

  assessStructuralDamageRisk(windData) {
    if (windData.speed < 30) return 'low';
    if (windData.speed < 45) return 'moderate';
    if (windData.speed < 60) return 'high';
    return 'severe';
  }

  analyzeLandslideRisk(rainfall, terrain, soilData) {
    const riskScore = this.calculateLandslideScore(rainfall, terrain, soilData);
    const severity = this.determineSeverity(riskScore, 'landslide');
    
    return {
      riskScore,
      severity,
      vulnerableAreas: this.identifyVulnerableSlopes(terrain),
      probability: riskScore / 100,
      earlyWarningTime: this.calculateWarningTime(riskScore),
    };
  }

  calculateLandslideScore(rainfall, terrain, soil) {
    const rainfallFactor = (rainfall.intensity / 50) * 40;
    const terrainFactor = terrain ? (terrain.slope / 90) * 35 : 25;
    const soilFactor = soil ? (soil.saturation / 100) * 25 : 15;
    
    return rainfallFactor + terrainFactor + soilFactor;
  }

  identifyVulnerableSlopes(terrain) {
    if (!terrain) return [];
    
    return terrain.areas.filter(area => area.slope > 30).map(area => ({
      location: area.location,
      slope: area.slope,
      risk: area.slope > 45 ? 'critical' : 'high',
    }));
  }

  calculateWarningTime(riskScore) {
    if (riskScore < 40) return '24-48 hours';
    if (riskScore < 60) return '12-24 hours';
    if (riskScore < 80) return '6-12 hours';
    return '1-6 hours';
  }

  determineSeverity(score, disasterType) {
    const thresholds = this.riskThresholds[disasterType];
    
    if (score < thresholds.low) return 'low';
    if (score < thresholds.medium) return 'medium';
    if (score < thresholds.high) return 'high';
    return 'critical';
  }

  generateComprehensiveAnalysis(satelliteData) {
    const analyses = {
      timestamp: new Date().toISOString(),
      flood: this.analyzeFloodRisk(satelliteData.rainfall, satelliteData.terrain),
      storm: satelliteData.stormSystems.length > 0 
        ? this.analyzeStormRisk(satelliteData.stormSystems[0], satelliteData.pressure)
        : null,
      landslide: this.analyzeLandslideRisk(
        satelliteData.rainfall, 
        satelliteData.terrain, 
        satelliteData.soil
      ),
      overallRisk: this.calculateOverallRisk(satelliteData),
    };

    return analyses;
  }

  calculateOverallRisk(satelliteData) {
    let totalRisk = 0;
    let riskCount = 0;

    Object.values(satelliteData.disasterSeverity).forEach(severity => {
      const severityScore = {
        low: 25,
        medium: 50,
        high: 75,
        critical: 100,
      }[severity] || 0;
      
      totalRisk += severityScore;
      riskCount++;
    });

    const averageRisk = riskCount > 0 ? totalRisk / riskCount : 0;
    
    return {
      score: averageRisk,
      level: this.determineSeverity(averageRisk, 'flood'),
      recommendations: this.generateRecommendations(averageRisk),
    };
  }

  generateRecommendations(riskScore) {
    const recommendations = [];

    if (riskScore > 70) {
      recommendations.push('Activate emergency protocols');
      recommendations.push('Prepare evacuation centers');
      recommendations.push('Alert all emergency services');
    }

    if (riskScore > 50) {
      recommendations.push('Monitor situation closely');
      recommendations.push('Prepare emergency supplies');
      recommendations.push('Inform vulnerable populations');
    }

    if (riskScore > 30) {
      recommendations.push('Increase monitoring frequency');
      recommendations.push('Review emergency plans');
    }

    if (recommendations.length === 0) {
      recommendations.push('Continue normal monitoring');
    }

    return recommendations;
  }
}

export default new DisasterAnalysisService();
