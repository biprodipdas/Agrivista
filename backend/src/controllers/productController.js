const {
  getAllProducts,
  getProductById,
  createProduct,
  searchProducts,
  getProductsByFarmer,
  deleteProduct,
  updateProduct,
  getRelatedProducts,
  
} = require("../models/productModel");

const streamifier =
  require("streamifier");

const cloudinary =
  require(
    "../config/cloudinary"
  );

const {
  getAllCategories,
} = require("../models/categoryModel");

const fetchProducts = async (
  req,
  res
) => {
  try {
    const products =
      await getAllProducts();

    res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const fetchProductById = async (
  req,
  res
) => {
  try {
    const product =
      await getProductById(
        req.params.id
      );

    if (!product) {
      return res.status(404).json({
        success: false,
        message:
          "Product not found",
      });
    }

    res.status(200).json({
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

const fetchCategories = async (
  req,
  res
) => {
  try {
    const categories =
      await getAllCategories();

    res.status(200).json({
      success: true,
      categories,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const addProduct =
  async (
    req,
    res
  ) => {
    try {

      let imageUrl = "";

      if (req.file) {

        imageUrl =
          await new Promise(
            (
              resolve,
              reject
            ) => {

              const stream =
                cloudinary.uploader.upload_stream(
                  {
                    folder:
                      "agrivista-products",
                  },

                  (
                    error,
                    result
                  ) => {

                    if (error)
                      reject(
                        error
                      );

                    else
                      resolve(
                        result.secure_url
                      );
                  }
                );

              streamifier.createReadStream(
                req.file.buffer
              )
                .pipe(stream);
            }
          );
      }

      const {
        name,
        description,
        category_id,
        quantity,
        unit,
        price,
        stock,
        organic,
        location,
      } = req.body;

      const product =
        await createProduct({
          name,
          description,

          image:
            imageUrl,

          category_id,

          farmer_id:
            req.user.id,

          quantity,
          unit,
          price,
          stock,
          organic,
          location,
        });

      res.status(201).json({
        success: true,
        message:
          "Product Added Successfully",
        product,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message:
          error.message,
      });

    }
  };

const filterProducts = async (
  req,
  res
) => {
  try {

    const {
      search,
      category,
      organic,
    } = req.query;

    const products =
      await searchProducts({
        search,
        category,
        organic,
      });

    res.status(200).json({
      success: true,
      count: products.length,
      products,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const getFarmerProducts =
  async (
    req,
    res
  ) => {

    try {

      const products =
        await getProductsByFarmer(
          req.user.id
        );

      res.status(200).json({
        success: true,
        count: products.length,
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

const removeProduct = async (
  req,
  res
) => {
  try {

    const product =
      await deleteProduct(
        req.params.id,
        req.user.id
      );

    if (!product) {
      return res.status(404).json({
        success: false,
        message:
          "Product Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message:
        "Product Deleted Successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message:
        error.message,
    });

  }
};

const editProduct = async (
  req,
  res
) => {

  try {

    const product =
      await updateProduct(
        req.params.id,
        req.user.id,
        req.body
      );

    if (!product) {
      return res.status(404).json({
        success: false,
        message:
          "Product Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message:
        "Product Updated Successfully",
      product,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message:
        error.message,
    });

  }

};

const fetchRelatedProducts =
async (
  req,
  res
) => {

  try {

    const {
      categoryId,
      productId,
    } = req.params;

    const products =
      await getRelatedProducts(
        categoryId,
        productId
      );

    res.status(200).json({
      success: true,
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



module.exports = {
  fetchProducts,
  fetchProductById,
  fetchCategories,
  addProduct,
  filterProducts,
  getFarmerProducts,
  removeProduct,
  editProduct,
  fetchRelatedProducts,
 
};