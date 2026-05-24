import Prediction from "../models/Prediction.js";
import { generateAIPrediction } from "../mock/aiPredictions.js";

export const getPredictions = async (req, res, next) => {
  try {
    const { type, riskLevel, province, limit = 20 } = req.query;
    const filter = {};
    if (type) filter.type = type;
    if (riskLevel) filter.riskLevel = riskLevel;
    if (province) filter["location.province"] = province;
    const predictions = await Prediction.find(filter)
      .sort({ predictedAt: -1 })
      .limit(parseInt(limit));
    res.json({ predictions, count: predictions.length });
  } catch (err) {
    next(err);
  }
};

export const getLatestPrediction = async (req, res, next) => {
  try {
    const prediction = await Prediction.findOne().sort({ predictedAt: -1 });
    if (!prediction) {
      const mock = generateAIPrediction();
      const created = await Prediction.create(mock);
      return res.json({ prediction: created });
    }
    res.json({ prediction });
  } catch (err) {
    next(err);
  }
};

export const generatePrediction = async (req, res, next) => {
  try {
    const { type, province } = req.body;
    const mockData = generateAIPrediction(type, province);
    const prediction = await Prediction.create(mockData);
    const io = req.app.get("io");
    if (io && prediction.riskLevel === "high" || prediction.riskLevel === "extreme") {
      io.emit("new-prediction", prediction);
    }
    res.status(201).json({ prediction });
  } catch (err) {
    next(err);
  }
};

export const getEvacuationRoutes = async (req, res, next) => {
  try {
    const { lat, lng, riskType } = req.query;
    const safeZones = [
      { name: "Kigali Heights", nameRw: "Imisozi ya Kigali", lat: -1.9441, lng: 30.0619, distance: "12 km" },
      { name: "Muhazi Safe Zone", nameRw: "Agace ka Muhazi", lat: -1.85, lng: 30.35, distance: "8 km" },
      { name: "Nyamata Highlands", nameRw: "Imisozi ya Nyamata", lat: -2.1, lng: 30.15, distance: "15 km" },
      { name: "Ruhengeri Shelter", nameRw: "Ubuhungiro bwa Ruhengeri", lat: -1.5, lng: 29.63, distance: "22 km" },
      { name: "Butare Central", nameRw: "Hagati ya Butare", lat: -2.6, lng: 29.74, distance: "18 km" },
    ];
    const routes = safeZones.map((zone) => ({
      ...zone,
      directions: [
        `${zone.distance} ${lat && lng ? "via main road heading northeast" : "follow marked evacuation route"}`,
        "Estimated travel: 25-40 minutes",
        "Avoid low-lying areas and river crossings",
      ],
    }));
    res.json({ safeZones: routes, warning: riskType || "flood" });
  } catch (err) {
    next(err);
  }
};
