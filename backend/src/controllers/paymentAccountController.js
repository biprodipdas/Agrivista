const {
  createPaymentAccount,
  getMyPaymentAccount,
} = require('../models/paymentAccountModel');

const createAccount = async (req, res) => {

  try {

    const {
      account_holder_name,
      bank_name,
      account_number,
      ifsc_code,
      branch_name,
    } = req.body;

    const account = await createPaymentAccount(
      req.user.id,
      account_holder_name,
      bank_name,
      account_number,
      ifsc_code,
      branch_name
    );

    res.status(201).json({
      success: true,
      account,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const getMyAccount = async (req, res) => {

  try {

    const account = await getMyPaymentAccount(req.user.id);

    res.json({
      success: true,
      account,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  createAccount,
  getMyAccount,
};