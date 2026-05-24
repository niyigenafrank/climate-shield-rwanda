import mongoose from "mongoose";

const reportSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  issueType: {
    type: String,
    enum: ["flooding", "drought", "deforestation", "pollution", "landslide", "other"],
    required: true,
  },
  location: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    province: { type: String, default: "" },
    district: { type: String, default: "" },
    address: { type: String, default: "" },
  },
  description: { type: String, required: true },
  photos: [{ type: String }],
  severity: {
    type: String,
    enum: ["low", "medium", "high", "critical"],
    default: "medium",
  },
  status: {
    type: String,
    enum: ["pending", "reviewed", "resolved", "dismissed"],
    default: "pending",
  },
  governmentResponse: { type: String, default: "" },
}, { timestamps: true });

reportSchema.index({ "location.province": 1, issueType: 1, status: 1 });

export default mongoose.model("Report", reportSchema);
