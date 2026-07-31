const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {

    fetchMyResaleOrders,
    fetchSingleResaleOrder,
    fetchBuyerIncomingOrders,
    fetchBuyerSingleOrder,
    updateStatus,
    dispatchResaleOrderController,

} = require("../controllers/resaleOrderController");

router.get(
    "/my-orders", 
    protect,
    fetchMyResaleOrders
);

router.get(
    "/my-orders/:id",
    protect,
    fetchSingleResaleOrder
);

router.get(
    "/buyer-orders/:id",
    protect,
    fetchBuyerSingleOrder

);

router.get(
    "/buyer-orders",
    protect,
    fetchBuyerIncomingOrders
);

router.put(
    "/:id/status",
    protect,
    updateStatus
);

router.put(
    "/dispatch/:id",
    protect,
    dispatchResaleOrderController
);

module.exports = router;