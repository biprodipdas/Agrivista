const express = require("express");

const router =
  express.Router();

const {
  addToWishlist,
  removeFromWishlist,
  getWishlist,
  getWishlistCount,
} = require(
  "../controllers/wishlistController"
);

const {
  protect,
} = require(
  "../middleware/authMiddleware"
);

router.post(
  "/wishlist",
  protect,
  addToWishlist
);

router.delete(
  "/wishlist/:id",
  protect,
  removeFromWishlist
);


router.get(
  "/wishlist",
  protect,
  getWishlist
);

router.get(
  "/wishlist/count",
  protect,
  getWishlistCount
);

module.exports = router;