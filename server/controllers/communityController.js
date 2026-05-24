import CommunityReport from "../models/CommunityReport.js";

export const getCommunityReports = async (req, res, next) => {
  try {
    const { province, reportType, severity, limit = 50 } = req.query;
    const filter = {};
    if (province) filter["location.province"] = province;
    if (reportType) filter.reportType = reportType;
    if (severity) filter.severity = severity;
    const reports = await CommunityReport.find(filter)
      .sort({ timestamp: -1 })
      .limit(parseInt(limit));
    res.json({ reports, count: reports.length });
  } catch (err) {
    next(err);
  }
};

export const createCommunityReport = async (req, res, next) => {
  try {
    const report = await CommunityReport.create({
      ...req.body,
      user: req.user?._id,
      userName: req.user?.name || req.body.userName || "Anonymous",
    });
    const io = req.app.get("io");
    if (io) io.emit("community-report", report);
    res.status(201).json({ report });
  } catch (err) {
    next(err);
  }
};

export const getNearbyReports = async (req, res, next) => {
  try {
    const { lat, lng, radiusKm = 50 } = req.query;
    if (!lat || !lng) {
      return res.status(400).json({ error: "lat and lng required" });
    }
    const radiusDeg = parseFloat(radiusKm) / 111;
    const reports = await CommunityReport.find({
      "location.lat": { $gte: parseFloat(lat) - radiusDeg, $lte: parseFloat(lat) + radiusDeg },
      "location.lng": { $gte: parseFloat(lng) - radiusDeg, $lte: parseFloat(lng) + radiusDeg },
    }).sort({ timestamp: -1 }).limit(30);
    res.json({ reports, count: reports.length });
  } catch (err) {
    next(err);
  }
};
