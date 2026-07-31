const {
  getPaymentAccounts,
  verifyPaymentAccount,
  getPayouts,
  approvePayout,
  rejectPayout,
  getTransactionLedger,
} = require('../models/adminPaymentModel');

/*
=========================================
Payment Accounts
=========================================
*/
const fetchPaymentAccounts = async (req, res) => {

  try {

    const accounts = await getPaymentAccounts();

    res.json({
      success: true,
      accounts,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const verifyAccount = async (req, res) => {

  try {

    const account = await verifyPaymentAccount(
      req.params.id,
      req.user.id
    );

    if (!account) {
      return res.status(404).json({
        success: false,
        message: 'Payment account not found',
      });
    }

    res.json({
      success: true,
      message: 'Bank account verified successfully',
      account,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

/*
=========================================
Payouts
=========================================
*/
const fetchPayouts = async (req, res) => {

  try {

    const payouts = await getPayouts();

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

const approvePayoutRequest = async (req, res) => {

  try {

    const payout = await approvePayout(
      req.params.id,
      req.user.id
    );

    if (!payout) {
      return res.status(404).json({
        success: false,
        message: 'Payout request not found',
      });
    }

    res.json({
      success: true,
      message: 'Payout approved successfully',
      payout,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const rejectPayoutRequest = async (req, res) => {

  try {

    const { reason } = req.body;

    const payout = await rejectPayout(
      req.params.id,
      reason || 'Rejected by admin',
      req.user.id
    );

    if (!payout) {
      return res.status(404).json({
        success: false,
        message: 'Payout request not found',
      });
    }

    res.json({
      success: true,
      message: 'Payout rejected successfully',
      payout,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

/*
=========================================
Transaction Ledger
=========================================
*/
const fetchTransactions = async (req, res) => {

  try {

    const transactions = await getTransactionLedger();

    res.json({
      success: true,
      transactions,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  fetchPaymentAccounts,
  verifyAccount,
  fetchPayouts,
  approvePayoutRequest,
  rejectPayoutRequest,
  fetchTransactions,
};