const express = require("express");
const router = express.Router();
const {
  sendNegotiationOffer,
  fetchBuyerNegotiations,
  fetchFarmerNegotiations,
  updateNegotiationStatus,
} = require("../controllers/negotiationController");
const { protect } = require("../middleware/authMiddleware");

// Buyer Endpoints
router.post("/send", protect, sendNegotiationOffer);
router.get("/my-negotiations", protect, fetchBuyerNegotiations);

// Farmer Endpoints
router.get("/farmer-negotiations",protect, fetchFarmerNegotiations);
router.put("/:id/status", protect, updateNegotiationStatus);

module.exports = router;