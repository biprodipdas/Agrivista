const express = require("express");

const router =
  express.Router();

const {
  fetchBuyerInventory,
} = require(
  "../controllers/inventoryController"
);

const {
  protect,
} = require(
  "../middleware/authMiddleware"
);

router.get(
  "/buyer",
  protect,
  fetchBuyerInventory
);

module.exports = router;