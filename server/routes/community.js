import { Router } from "express";
import { getCommunityReports, createCommunityReport, getNearbyReports } from "../controllers/communityController.js";
import { protect } from "../middleware/auth.js";

const router = Router();

router.get("/", getCommunityReports);
router.post("/", protect, createCommunityReport);
router.get("/nearby", getNearbyReports);

export default router;
