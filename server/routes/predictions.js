import { Router } from "express";
import {
  getPredictions,
  getLatestPrediction,
  generatePrediction,
  getEvacuationRoutes,
} from "../controllers/predictionController.js";

const router = Router();

router.get("/", getPredictions);
router.get("/latest", getLatestPrediction);
router.post("/generate", generatePrediction);
router.get("/evacuation-routes", getEvacuationRoutes);

export default router;
