const { getDashboardStats } = require('../models/adminModel');

const adminDashboard = async (req, res) => {

  try {

    const stats = await getDashboardStats();

    res.json({
      success: true,
      stats,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  adminDashboard,
};