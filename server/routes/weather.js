import { Router } from "express";
import { getCurrentWeather, getForecast, getHistoricalWeather } from "../controllers/weatherController.js";

const router = Router();

router.get("/current", getCurrentWeather);
router.get("/forecast", getForecast);
router.get("/historical", getHistoricalWeather);

export default router;
