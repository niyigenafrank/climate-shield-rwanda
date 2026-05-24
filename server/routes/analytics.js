import { Router } from "express";
import { getDashboardStats, getReportsByRegion, getPredictionTrends } from "../controllers/analyticsController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = Router();

router.get("/dashboard", protect, getDashboardStats);
router.get("/reports-by-region", protect, getReportsByRegion);
router.get("/prediction-trends", protect, getPredictionTrends);

export default router;
