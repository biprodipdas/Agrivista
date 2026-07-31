const express = require("express");

const router = express.Router();

const {
  createWarehouseEntry,
  fetchBuyerWarehouse,
  fetchWarehouseById,
  updateWarehouse,
  reserveWarehouseStock,
  releaseWarehouseStock,
} = require("../controllers/warehouseController");

const {
  protect,
} = require("../middleware/authMiddleware");

/*
=========================================
Create Warehouse Entry
POST /api/warehouse
=========================================
*/

router.post(
  "/",
  protect,
  createWarehouseEntry
);

/*
=========================================
Buyer Warehouse
GET /api/warehouse/buyer
=========================================
*/

router.get(
  "/buyer",
  protect,
  fetchBuyerWarehouse
);

/*
=========================================
Single Warehouse Item
GET /api/warehouse/:id
=========================================
*/

router.get(
  "/:id",
  protect,
  fetchWarehouseById
);

/*
=========================================
Update Warehouse
PUT /api/warehouse/:id
=========================================
*/

router.put(
  "/:id",
  protect,
  updateWarehouse
);

/*
=========================================
Reserve Stock
PUT /api/warehouse/:id/reserve
=========================================
*/

router.put(
  "/:id/reserve",
  protect,
  reserveWarehouseStock
);

/*
=========================================
Release Reserved Stock
PUT /api/warehouse/:id/release
=========================================
*/

router.put(
  "/:id/release",
  protect,
  releaseWarehouseStock
);

module.exports = router;