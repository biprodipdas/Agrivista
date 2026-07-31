const {
  getAllWarehouses,
  getInventoryBatches,
  adjustInventoryStock,
  markDamagedStock,
  transferInventoryStock,
} = require('../models/adminWarehouseModel');

/*
=========================================
Get All Warehouses
=========================================
*/
const fetchWarehouses = async (req, res) => {

  try {

    const warehouses = await getAllWarehouses();

    res.json({
      success: true,
      warehouses,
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
Get Inventory
=========================================
*/
const fetchInventory = async (req, res) => {

  try {

    const inventory = await getInventoryBatches();

    res.json({
      success: true,
      inventory,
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
Adjust Stock
=========================================
*/
const adjustStock = async (req, res) => {

  try {

    const { quantity, reason } = req.body;

    const result = await adjustInventoryStock(
      req.params.id,
      Number(quantity),
      reason || 'Manual adjustment',
      req.user.id
    );

    res.json({
      success: true,
      message: 'Stock adjusted successfully',
      result,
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
Mark Damaged Stock
=========================================
*/
const markDamaged = async (req, res) => {

  try {

    const { quantity, reason } = req.body;

    const result = await markDamagedStock(
      req.params.id,
      Number(quantity),
      reason || 'Damaged stock',
      req.user.id
    );

    res.json({
      success: true,
      message: 'Damaged stock updated',
      result,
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
Transfer Stock
=========================================
*/
const transferStock = async (req, res) => {

  try {

    const {
      from_warehouse_id,
      to_warehouse_id,
      quantity,
    } = req.body;

    const result = await transferInventoryStock(
      from_warehouse_id,
      to_warehouse_id,
      Number(quantity),
      req.user.id
    );

    res.json({
      success: true,
      message: 'Stock transferred successfully',
      result,
    });

  } catch (error) {

    res.status(400).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  fetchWarehouses,
  fetchInventory,
  adjustStock,
  markDamaged,
  transferStock,
};