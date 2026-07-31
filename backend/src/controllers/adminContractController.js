const {
  getAllContracts,
  getContractById,
  getNegotiationHistory,
  updateContractStatus,
  markContractDispute,
} = require('../models/adminContractModel');

/*
=========================================
All Contracts
=========================================
*/
const fetchContracts = async (req, res) => {

  try {

    const {
      status = '',
      startDate = '',
      endDate = '',
    } = req.query;

    const contracts = await getAllContracts(
      status,
      startDate,
      endDate
    );

    res.json({
      success: true,
      contracts,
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
Single Contract
=========================================
*/
const fetchContractById = async (req, res) => {

  try {

    const contract = await getContractById(req.params.id);

    if (!contract) {
      return res.status(404).json({
        success: false,
        message: 'Contract not found',
      });
    }

    const negotiations = await getNegotiationHistory(
     contract.product_id
    );

    res.json({
      success: true,
      contract,
      negotiations,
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
Update Status
=========================================
*/
const changeContractStatus = async (req, res) => {

  try {

    const contract = await updateContractStatus(
      req.params.id,
      req.body.status
    );

    res.json({
      success: true,
      contract,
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
Mark Dispute
=========================================
*/
const markDispute = async (req, res) => {

  try {

    const contract = await markContractDispute(
      req.params.id,
      req.body.dispute_status
    );

    res.json({
      success: true,
      contract,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  fetchContracts,
  fetchContractById,
  changeContractStatus,
  markDispute,
};