const {
  getAllProducts,
  getProductByIdAdmin,
  updateProductStatus,
  deleteProductAdmin,
} = require('../models/adminProductModel');

const fetchProducts = async (req, res) => {

  try {

    const { search = '', category = '' } = req.query;

    const products = await getAllProducts(search, category);

    res.json({
      success: true,
      products,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const fetchProductById = async (req, res) => {

  try {

    const product = await getProductByIdAdmin(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    res.json({
      success: true,
      product,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const changeProductStatus = async (req, res) => {

  try {

    const product = await updateProductStatus(
      req.params.id,
      req.body.status
    );

    res.json({
      success: true,
      product,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const removeProduct = async (req, res) => {

  try {

    await deleteProductAdmin(req.params.id);

    res.json({
      success: true,
      message: 'Product deleted',
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  fetchProducts,
  fetchProductById,
  changeProductStatus,
  removeProduct,
};