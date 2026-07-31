const express = require("express");

const router = express.Router();

const { adminOnly } = require('../middleware/adminMiddleware');

const {
  fetchProducts,
  fetchProductById,
  fetchCategories,
  addProduct,
  filterProducts,
  getFarmerProducts,
  removeProduct,
  editProduct,
  fetchRelatedProducts,

} = require("../controllers/productController");

const {
  protect,
} = require("../middleware/authMiddleware");

const upload =
  require(
    "../middleware/uploadMiddleware"
  );

// Public Routes

router.get(
  "/products/search",
  filterProducts
);

router.get(
  "/farmer/products",
  protect,
  getFarmerProducts
);

router.get(
  "/products",
  fetchProducts
);

router.get(
  "/products/:id",
  fetchProductById
);

router.get(
  "/categories",
  fetchCategories
);

router.delete(
  "/products/:id",
  protect,
  removeProduct
);
router.put(
  "/products/:id",
  protect,
  editProduct
);

router.get(
  "/related/:categoryId/:productId",
  fetchRelatedProducts
);

// Protected Route (Farmer Product Upload)

router.post(
  "/products",
  protect,
  upload.single("image"),
  addProduct
);



module.exports = router;