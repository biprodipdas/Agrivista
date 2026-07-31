const express = require('express');
const router = express.Router();

const { protect } = require('../middleware/authMiddleware');

const {
  createAccount,
  getMyAccount,
} = require('../controllers/paymentAccountController');

router.post('/account', protect, createAccount);

router.get('/account/me', protect, getMyAccount);

module.exports = router;