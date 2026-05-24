import Report from "../models/Report.js";

export const getReports = async (req, res, next) => {
  try {
    const { issueType, province, status, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (issueType) filter.issueType = issueType;
    if (province) filter["location.province"] = province;
    if (status) filter.status = status;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const reports = await Report.find(filter)
      .populate("user", "name province")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));
    const total = await Report.countDocuments(filter);
    res.json({ reports, total, page: parseInt(page), pages: Math.ceil(total / parseInt(limit)) });
  } catch (err) {
    next(err);
  }
};

export const getReportById = async (req, res, next) => {
  try {
    const report = await Report.findById(req.params.id).populate("user", "name province phone");
    if (!report) return res.status(404).json({ error: "Report not found" });
    res.json({ report });
  } catch (err) {
    next(err);
  }
};

export const createReport = async (req, res, next) => {
  try {
    const report = await Report.create({ ...req.body, user: req.user._id });
    const io = req.app.get("io");
    if (io) io.emit("new-report", report);
    res.status(201).json({ report });
  } catch (err) {
    next(err);
  }
};

export const updateReportStatus = async (req, res, next) => {
  try {
    const { status, governmentResponse } = req.body;
    const report = await Report.findByIdAndUpdate(
      req.params.id,
      { status, governmentResponse },
      { new: true, runValidators: true }
    );
    if (!report) return res.status(404).json({ error: "Report not found" });
    res.json({ report });
  } catch (err) {
    next(err);
  }
};
