import Alert from "../models/Alert.js";

export const getAlerts = async (req, res, next) => {
  try {
    const { type, severity, province, active } = req.query;
    const filter = {};
    if (type) filter.type = type;
    if (severity) filter.severity = severity;
    if (province) filter["location.province"] = province;
    if (active !== undefined) filter.active = active === "true";
    const alerts = await Alert.find(filter).sort({ createdAt: -1 }).limit(100);
    res.json({ alerts, count: alerts.length });
  } catch (err) {
    next(err);
  }
};

export const getAlertById = async (req, res, next) => {
  try {
    const alert = await Alert.findById(req.params.id);
    if (!alert) return res.status(404).json({ error: "Alert not found" });
    res.json({ alert });
  } catch (err) {
    next(err);
  }
};

export const createAlert = async (req, res, next) => {
  try {
    const alert = await Alert.create(req.body);
    const io = req.app.get("io");
    if (io) {
      io.emit("new-alert", alert);
      if (alert.severity === "high" || alert.severity === "critical") {
        io.emit("critical-alert", alert);
      }
    }
    res.status(201).json({ alert });
  } catch (err) {
    next(err);
  }
};

export const dismissAlert = async (req, res, next) => {
  try {
    const alert = await Alert.findById(req.params.id);
    if (!alert) return res.status(404).json({ error: "Alert not found" });
    if (!alert.dismissedBy.includes(req.user._id)) {
      alert.dismissedBy.push(req.user._id);
    }
    await alert.save();
    res.json({ alert });
  } catch (err) {
    next(err);
  }
};
