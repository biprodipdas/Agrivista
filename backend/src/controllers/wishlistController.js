const {
  addWishlist,
  removeWishlist,
  getWishlistProducts,
  wishlistCount,
} = require("../models/wishlistModel");

const addToWishlist = async (req, res) => {

  try {

    const {
      productId,
      resaleListingId,
    } = req.body;

    const product = await addWishlist({

      userId: req.user.id,

      productId,

      resaleListingId,

    });

    res.status(201).json({
      success: true,
      message: "Added To Wishlist",
      product,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

const removeFromWishlist = async (req, res) => {

  try {

    await removeWishlist(req.params.id);

    res.status(200).json({
      success: true,
      message: "Removed From Wishlist",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const getWishlist =
  async (
    req,
    res
  ) => {

    try {

      const products =
        await getWishlistProducts(
          req.user.id
        );

      res.status(200).json({
        success: true,
        count:
          products.length,
        products,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message:
          error.message,
      });

    }

  };

  const getWishlistCount =
async (
  req,
  res
) => {

  try {

    const count =
      await wishlistCount(
        req.user.id
      );

    res.status(200).json({
      success: true,
      count,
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
  addToWishlist,
  removeFromWishlist,
  getWishlist,
  getWishlistCount,
};