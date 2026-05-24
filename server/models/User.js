import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["citizen", "authority", "admin"], default: "citizen" },
  province: { type: String, default: "" },
  phone: { type: String, default: "" },
  avatar: { type: String, default: "" },
  preferences: {
    language: { type: String, enum: ["EN", "KIN"], default: "EN" },
    alertsEnabled: { type: Boolean, default: true },
    notifyFlood: { type: Boolean, default: true },
    notifyStorm: { type: Boolean, default: true },
    notifyHeatwave: { type: Boolean, default: true },
    notifyDrought: { type: Boolean, default: true },
  },
}, { timestamps: true });

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

export default mongoose.model("User", userSchema);
