const pool = require("../config/db");

const {
  createContract,
  getBuyerContracts,
  getFarmerContracts,
  updateContractStatus,
} = require("../models/contractModel");

const {
  createInventory,
} = require("../models/inventoryModel");

const {
    createWarehouse,
} = require("../models/warehouseModel");

const createNewContract = async (
  req,
  res
) => {
  try {

    const {
      farmer_id,
      product_id,
      quantity,
      contract_price,
      token_amount,
    } = req.body;

    const contract =
      await createContract({
        buyer_id: req.user.id,
        farmer_id,
        product_id,
        quantity,
        agreed_price: contract_price,
        token_amount,
      });

    res.status(201).json({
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

const fetchBuyerContracts =
async (req, res) => {

  try {

    const contracts =
      await getBuyerContracts(
        req.user.id
      );

    res.status(200).json({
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

const fetchFarmerContracts =
async (req, res) => {

  try {

    const contracts =
      await getFarmerContracts(
        req.user.id
      );

    res.status(200).json({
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

const changeContractStatus = async (req, res) => {
  try {

    const status = req.body.status.toLowerCase();

    // Update contract status
    const contract = await updateContractStatus(
      req.params.id,
      status
    );

    /*
    =========================================
    Contract Completed
    =========================================
    */

    if (status === "completed") {

      // Prevent duplicate inventory creation
      const existingInventory = await pool.query(
        `SELECT id FROM inventory WHERE contract_id = $1`,
        [contract.id]
      );

      if (existingInventory.rows.length === 0) {

        /*
        Inventory Create
        */

        const inventory = await createInventory({

          buyer_id: contract.buyer_id,

          contract_id: contract.id,

          product_id: contract.product_id,

          quantity: contract.quantity,

          purchase_price: contract.agreed_price,

        });

        /*
        Warehouse Create
        */

        await createWarehouse({

          buyer_id: contract.buyer_id,

          inventory_id: inventory.id,

          product_id: contract.product_id,

          available_quantity: contract.quantity,

          reserved_quantity: 0,

          damaged_quantity: 0,

          batch_number: `BATCH-${contract.id}`,

          storage_location: "Main Warehouse",

        });

      }

    }

    res.status(200).json({

      success: true,

      message: "Contract status updated successfully",

      contract,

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

module.exports = {
  createNewContract,
  fetchBuyerContracts,
  fetchFarmerContracts,
  changeContractStatus,
};