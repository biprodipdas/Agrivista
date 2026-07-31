
const {
  getOverview,
  getRevenueTrend,
  getOrdersTrend,
  getUserGrowth,
  getCategorySales,
  getTopFarmers,
  getTopProducts,
  getWarehouseUtilization,
} = require('../models/adminAnalyticsModel');

/*
=========================================
Overview
=========================================
*/
const fetchOverview = async (req, res) => {

  try {

    const data = await getOverview();

    res.json({
      success: true,
      data,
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
Revenue Trend
=========================================
*/
const fetchRevenueTrend = async (req, res) => {

  try {

    const data = await getRevenueTrend();

    res.json({
      success: true,
      data,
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
Orders Trend
=========================================
*/
const fetchOrdersTrend = async (req, res) => {

  try {

    const data = await getOrdersTrend();

    res.json({
      success: true,
      data,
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
User Growth
=========================================
*/
const fetchUserGrowth = async (req, res) => {

  try {

    const data = await getUserGrowth();

    res.json({
      success: true,
      data,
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
Category Sales
=========================================
*/
const fetchCategorySales = async (req, res) => {

  try {

    const data = await getCategorySales();

    res.json({
      success: true,
      data,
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
Top Farmers
=========================================
*/
const fetchTopFarmers = async (req, res) => {

  try {

    const data = await getTopFarmers();

    res.json({
      success: true,
      data,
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
Top Products
=========================================
*/
const fetchTopProducts = async (req, res) => {

  try {

    const data = await getTopProducts();

    res.json({
      success: true,
      data,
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
Warehouse Utilization
=========================================
*/
const fetchWarehouseUtilization = async (req, res) => {

  try {

    const data = await getWarehouseUtilization();

    res.json({
      success: true,
      data,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  fetchOverview,
  fetchRevenueTrend,
  fetchOrdersTrend,
  fetchUserGrowth,
  fetchCategorySales,
  fetchTopFarmers,
  fetchTopProducts,
  fetchWarehouseUtilization,
};

