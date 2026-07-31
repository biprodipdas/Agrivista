const express = require("express");
const router = express.Router();
const { fetchPlatformStats } = require("../controllers/statsController");

router.get("/platform-stats", fetchPlatformStats);

module.exports = router;