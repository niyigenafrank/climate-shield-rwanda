import { Router } from "express";
import { getReports, getReportById, createReport, updateReportStatus } from "../controllers/reportController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = Router();

router.get("/", getReports);
router.get("/:id", getReportById);
router.post("/", protect, createReport);
router.patch("/:id/status", protect, authorize("admin", "authority"), updateReportStatus);

export default router;
