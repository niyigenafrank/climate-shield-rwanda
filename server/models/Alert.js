import mongoose from "mongoose";

const alertSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ["flood", "storm", "heatwave", "drought", "wildfire", "landslide"],
    required: true,
  },
  severity: {
    type: String,
    enum: ["low", "medium", "high", "critical"],
    required: true,
  },
  title: { type: String, required: true },
  titleRw: { type: String, required: true },
  description: { type: String, required: true },
  descriptionRw: { type: String, required: true },
  location: {
    province: { type: String, required: true },
    district: { type: String, default: "" },
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
  },
  recommendation: { type: String, default: "" },
  recommendationRw: { type: String, default: "" },
  predictedStart: { type: Date },
  predictedEnd: { type: Date },
  source: {
    type: String,
    enum: ["satellite", "ai", "user", "government"],
    default: "ai",
  },
  active: { type: Boolean, default: true },
  dismissedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
}, { timestamps: true });

alertSchema.index({ type: 1, severity: 1, active: 1 });
alertSchema.index({ "location.province": 1 });

export default mongoose.model("Alert", alertSchema);
