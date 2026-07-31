const {
  getBuyerInventory,
} = require("../models/inventoryModel");

const fetchBuyerInventory =
async (req, res) => {

  try {

    const inventory =
      await getBuyerInventory(
        req.user.id
      );

    res.status(200).json({
      success: true,
      count: inventory.length,
      inventory,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

module.exports = {
  fetchBuyerInventory,
};