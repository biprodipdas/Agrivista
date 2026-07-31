const express =
  require("express");

const router =
  express.Router();

const {
  placeOrder,
  fetchFarmerOrders,
  fetchFarmerMarketplaceOrders,
  changeMarketplaceOrderStatus,
  changeOrderStatus,
  fetchBuyerOrders,
  fetchBuyerStats,
  createMarketplaceOrder,
  fetchConsumerOrders,
  fetchConsumerOrderById,
  fetchConsumerDashboard,
  getConsumerRecentOrdersController,
  updateMarketplaceTrackingController
} = require(
  "../controllers/orderController"
);

const {
  protect,
 
} = require(
  "../middleware/authMiddleware"
);

router.post(
  "/orders",
  protect,
  placeOrder
);

router.get(
  "/farmer/orders",
  protect,
  fetchFarmerOrders
);

router.put(
  "/orders/:id/status",
  protect,
  changeOrderStatus
);

router.get(
"/buyer/orders",
protect,
fetchBuyerOrders
);

router.get(
"/buyer/stats",
protect,
fetchBuyerStats
);

router.post(

"/marketplace",

protect,

createMarketplaceOrder

);

router.get(
    "/consumer/orders",
    protect,
    fetchConsumerOrders
);

router.get(

    "/farmer/marketplace/orders",

    protect,

    fetchFarmerMarketplaceOrders

);

router.put(

    "/farmer/marketplace/orders/:id/status",

    protect,

    changeMarketplaceOrderStatus

);

router.get(

"/consumer/orders/:id",

protect,

fetchConsumerOrderById

);

router.get(

"/consumer/dashboard",

protect,

fetchConsumerDashboard

);

router.get(
"/consumer/recent-orders",
protect,
getConsumerRecentOrdersController
);

router.put(

"/farmer/marketplace/orders/:id/tracking",

protect,

updateMarketplaceTrackingController

);

module.exports =
  router;