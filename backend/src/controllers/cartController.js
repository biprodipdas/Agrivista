const {
  addToCart,
  getUserCart,
  removeCartItem,
  updateCartQuantity,
  clearUserCart,
} = require("../models/cartModel");

const addItemToCart = async (req, res) => {

  try {

    const {
      productId,
      resaleListingId,
      quantity,
    } = req.body;

    const item = await addToCart({

      userId: req.user.id,

      productId,

      resaleListingId,

      quantity,

    });

    res.status(201).json({

      success: true,
      message: "Added to Cart",
      item,

    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,

    });
  }
};

const getCart = async (
  req,
  res
) => {

  try {

    const cart =
      await getUserCart(
        req.user.id
      );

    res.status(200).json({
      success: true,
      count: cart.length,
      cart,
    });

  } catch (error) {
     console.log(error); 

    res.status(500).json({
      success: false,
      message:
        error.message,
    });

  }
};

const deleteCartItem =
  async (req, res) => {

    try {

      const item =
        await removeCartItem(
          req.params.id
        );

      res.status(200).json({
        success: true,
        message:
          "Item Removed",
        item,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message:
          error.message,
      });

    }
};

const changeQuantity =
  async (
    req,
    res
  ) => {

    try {

      const {
        quantity,
      } = req.body;

      const item =
        await updateCartQuantity(
          req.params.id,
          quantity
        );

      res.status(200).json({
        success: true,
        item,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message:
          error.message,
      });

    }
};

const clearCart =
  async (req, res) => {

    try {

      await clearUserCart(
        req.user.id
      );

      res.status(200).json({
        success: true,
        message:
          "Cart Cleared Successfully",
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message:
          error.message,
      });

    }

  };

module.exports = {
  addItemToCart,
  getCart,
  deleteCartItem,
  changeQuantity,
  clearCart,
};