const express = require('express');
const router = express.Router();

const { protect } = require('../middleware/authMiddleware');

const {
  requestPayout,
  fetchMyPayouts,
} = require('../controllers/payoutController');

/*
=========================================
Payout Request
=========================================
*/
router.post(
  '/request',
  protect,
  requestPayout
);

/*
=========================================
My Payout History
=========================================
*/
router.get(
  '/my',
  protect,
  fetchMyPayouts
);

module.exports = router;