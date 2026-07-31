const {
  createPayoutRequest,
  getMyPayoutRequests,
} = require('../models/payoutModel');

/*
=========================================
Create Payout Request
=========================================
*/
const requestPayout = async (req, res) => {

  try {

    const {
      amount,
      request_note,
    } = req.body;

    if (!amount || Number(amount) <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Valid payout amount is required',
      });
    }

    const payout = await createPayoutRequest(
      req.user.id,
      Number(amount),
      request_note || ''
    );

    res.status(201).json({
      success: true,
      message: 'Payout request submitted successfully',
      payout,
    });

  } catch (error) {

    res.status(400).json({
      success: false,
      message: error.message,
    });

  }
};

/*
=========================================
Get My Payout Requests
=========================================
*/
const fetchMyPayouts = async (req, res) => {

  try {

    const payouts = await getMyPayoutRequests(req.user.id);

    res.json({
      success: true,
      payouts,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  requestPayout,
  fetchMyPayouts,
};
