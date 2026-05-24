import { Router } from "express";
import { getAlerts, getAlertById, createAlert, dismissAlert } from "../controllers/alertController.js";
import { protect } from "../middleware/auth.js";

const router = Router();

router.get("/", getAlerts);
router.get("/:id", getAlertById);
router.post("/", protect, createAlert);
router.patch("/:id/dismiss", protect, dismissAlert);

export default router;
