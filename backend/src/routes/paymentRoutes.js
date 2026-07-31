const express = require("express");

const router = express.Router();

const {
  fetchPaymentHistory,
  fetchBuyerTotalSpent,
  fetchPaymentById,
  createContractPayment,
  verifyContractPayment,
  createMarketplacePayment,
  verifyMarketplacePayment,
  createResalePayment,
  verifyResalePayment

} = require("../controllers/paymentController");

const {

  protect,

} = require("../middleware/authMiddleware");

/*
=========================================
Payment History
=========================================
*/

router.get(
  "/history",
  protect,
  fetchPaymentHistory
);

router.get(
  "/buyer/total-spent",
  protect,
  fetchBuyerTotalSpent
);

/*
=========================================
Single Payment
=========================================
*/

router.get(
  "/:id",
  protect,
  fetchPaymentById
);

/*
=========================================
Create Contract Payment
=========================================
*/

router.post(
  "/contract",
  protect,
  createContractPayment
);

/*
=========================================
Verify Razorpay Payment
=========================================
*/

router.post(
  "/contract/verify",
  protect,
  verifyContractPayment
);

router.post(
  "/marketplace",
  protect,
  createMarketplacePayment
);

router.post(
  "/marketplace/verify",
  protect,
  verifyMarketplacePayment
);

router.post(
"/resale",
protect,
createResalePayment
);

router.post(
"/resale/verify",
protect,
verifyResalePayment
);


module.exports = router;