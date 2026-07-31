const {
  createWarehouse,
  getBuyerWarehouse,
  getWarehouseById,
  updateWarehouseStock,
  reserveStock,
  releaseReservedStock,
} = require("../models/warehouseModel");

/*
=========================================
Create Warehouse Entry
=========================================
*/

const createWarehouseEntry = async (req, res) => {

  try {

    const warehouse = await createWarehouse(req.body);

    res.status(201).json({
      success: true,
      warehouse,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

/*
=========================================
Buyer Warehouse
=========================================
*/

const fetchBuyerWarehouse = async (req, res) => {

  try {

    const warehouse = await getBuyerWarehouse(
      req.user.id
    );

    res.status(200).json({
      success: true,
      warehouse,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

/*
=========================================
Single Warehouse Item
=========================================
*/

const fetchWarehouseById = async (req, res) => {

  try {

    const warehouse = await getWarehouseById(
      req.params.id
    );

    if (!warehouse) {

      return res.status(404).json({
        success: false,
        message: "Warehouse item not found",
      });

    }

    res.status(200).json({
      success: true,
      warehouse,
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
Update Warehouse
=========================================
*/

/*
=========================================
Update Warehouse
=========================================
*/

const updateWarehouse = async (req, res) => {

  try {

    const warehouse =
    await updateWarehouseStock(

      req.params.id,

      req.body

    );

    res.status(200).json({

      success: true,

      warehouse,

    });

  }

  catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,

      message: error.message,

    });

  }

};
/*
=========================================
Reserve Stock
=========================================
*/

const reserveWarehouseStock = async (req, res) => {

  try {

    const warehouse =
      await reserveStock(
        req.params.id,
        req.body.quantity
      );

    res.status(200).json({
      success: true,
      warehouse,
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
Release Reserved Stock
=========================================
*/

const releaseWarehouseStock = async (req, res) => {

  try {

    const warehouse =
      await releaseReservedStock(
        req.params.id,
        req.body.quantity
      );

    res.status(200).json({
      success: true,
      warehouse,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

module.exports = {
  createWarehouseEntry,
  fetchBuyerWarehouse,
  fetchWarehouseById,
  updateWarehouse,
  reserveWarehouseStock,
  releaseWarehouseStock,
};