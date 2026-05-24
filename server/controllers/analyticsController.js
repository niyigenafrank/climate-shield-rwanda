import Report from "../models/Report.js";
import Alert from "../models/Alert.js";
import Prediction from "../models/Prediction.js";

export const getDashboardStats = async (req, res, next) => {
  try {
    const totalReports = await Report.countDocuments();
    const pendingReports = await Report.countDocuments({ status: "pending" });
    const activeAlerts = await Alert.countDocuments({ active: true });
    const criticalAlerts = await Alert.countDocuments({ active: true, severity: "critical" });
    const highPredictions = await Prediction.countDocuments({ riskLevel: { $in: ["high", "extreme"] } });

    const reportsByType = await Report.aggregate([
      { $group: { _id: "$issueType", count: { $sum: 1 } } },
    ]);

    const reportsByProvince = await Report.aggregate([
      { $group: { _id: "$location.province", count: { $sum: 1 } } },
    ]);

    const alertsByType = await Alert.aggregate([
      { $match: { active: true } },
      { $group: { _id: "$type", count: { $sum: 1 } } },
    ]);

    res.json({
      totalReports,
      pendingReports,
      activeAlerts,
      criticalAlerts,
      highPredictions,
      reportsByType: reportsByType.reduce((acc, r) => ({ ...acc, [r._id]: r.count }), {}),
      reportsByProvince: reportsByProvince.reduce((acc, r) => ({ ...acc, [r._id]: r.count }), {}),
      alertsByType: alertsByType.reduce((acc, r) => ({ ...acc, [r._id]: r.count }), {}),
    });
  } catch (err) {
    next(err);
  }
};

export const getReportsByRegion = async (req, res, next) => {
  try {
    const reports = await Report.find({ "location.lat": { $exists: true }, "location.lng": { $exists: true } })
      .select("issueType location severity status createdAt")
      .lean();
    res.json({ reports, count: reports.length });
  } catch (err) {
    next(err);
  }
};

export const getPredictionTrends = async (req, res, next) => {
  try {
    const trends = await Prediction.aggregate([
      { $group: { _id: { type: "$type", riskLevel: "$riskLevel" }, count: { $sum: 1 } } },
      { $sort: { "_id.type": 1 } },
    ]);
    res.json({ trends });
  } catch (err) {
    next(err);
  }
};
