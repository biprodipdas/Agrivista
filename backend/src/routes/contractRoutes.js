const express = require("express");

const router =
  express.Router();

const {
  createNewContract,
  fetchBuyerContracts,
  fetchFarmerContracts,
  changeContractStatus,
} = require(
  "../controllers/contractController"
);

const {
  protect,
} = require(
  "../middleware/authMiddleware"
);

router.post(
  "/contracts",
  protect,
  createNewContract
);

router.get(
  "/buyer/contracts",
  protect,
  fetchBuyerContracts
);

router.get(
  "/farmer/contracts",
  protect,
  fetchFarmerContracts
);

router.put(
  "/contracts/:id/status",
  protect,
  changeContractStatus
);

module.exports = router;