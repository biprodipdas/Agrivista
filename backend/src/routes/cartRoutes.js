const express =
  require("express");

const router =
  express.Router();

const {
  addItemToCart,
  getCart,
  deleteCartItem,
  changeQuantity,
   clearCart,
} = require(
  "../controllers/cartController"
);

const {
  protect,
} = require(
  "../middleware/authMiddleware"
);

router.post(
  "/cart",
  protect,
  addItemToCart
);

router.get(
  "/cart",
  protect,
  getCart
);

router.delete(
  "/cart/clear",
  protect,
  clearCart
);

router.delete(
  "/cart/:id",
  protect,
  deleteCartItem
);

router.put(
  "/cart/:id",
  protect,
  changeQuantity
);

module.exports = router;