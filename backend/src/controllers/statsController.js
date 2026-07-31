const { getPlatformStats } = require("../models/statsModel");

const fetchPlatformStats = async (req, res) => {
  try {
    const stats = await getPlatformStats();
    res.status(200).json({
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

module.exports = { fetchPlatformStats };