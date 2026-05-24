import mongoose from "mongoose";

const communityReportSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  userName: { type: String, required: true },
  reportType: {
    type: String,
    enum: ["flooding", "drought", "storm", "heatwave", "fire", "other"],
    required: true,
  },
  description: { type: String, required: true },
  descriptionRw: { type: String, default: "" },
  location: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    province: { type: String, required: true },
    district: { type: String, default: "" },
  },
  severity: {
    type: String,
    enum: ["low", "medium", "high", "critical"],
    default: "medium",
  },
  verified: { type: Boolean, default: false },
  timestamp: { type: Date, default: Date.now },
  expiresAt: { type: Date, default: () => new Date(Date.now() + 24 * 60 * 60 * 1000) },
});

communityReportSchema.index({ "location.province": 1, timestamp: -1 });

export default mongoose.model("CommunityReport", communityReportSchema);
