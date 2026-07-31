const express = require("express");
const router = express.Router();
const { getWeatherAdvice, askAgriExpert } = require("../controllers/aiController");

// AI endpoint triggers
router.post("/weather-advice", getWeatherAdvice);
router.post("/ask-expert", askAgriExpert);

module.exports = router;