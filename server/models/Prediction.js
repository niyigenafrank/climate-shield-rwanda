import mongoose from "mongoose";

const predictionSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ["flood", "drought", "storm", "heatwave", "rainfall", "temperature"],
    required: true,
  },
  riskLevel: {
    type: String,
    enum: ["low", "moderate", "high", "extreme"],
    required: true,
  },
  location: {
    province: { type: String, required: true },
    district: { type: String, default: "" },
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
  },
  predictedAt: { type: Date, required: true },
  confidence: { type: Number, min: 0, max: 100, default: 75 },
  summary: { type: String, required: true },
  summaryRw: { type: String, required: true },
  details: { type: mongoose.Schema.Types.Mixed },
  affectedArea: {
    radiusKm: { type: Number },
    population: { type: Number },
  },
  recommendations: [{ type: String }],
  source: { type: String, enum: ["ai", "satellite", "hybrid"], default: "ai" },
}, { timestamps: true });

predictionSchema.index({ type: 1, riskLevel: 1 });
predictionSchema.index({ "location.province": 1, predictedAt: -1 });

export default mongoose.model("Prediction", predictionSchema);
