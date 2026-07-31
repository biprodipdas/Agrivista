const {
  getAllResaleListings,
  getResaleListingById,
  updateResaleListingStatus,
  updateResaleListing,
  deleteResaleListing,
} = require('../models/adminResaleListingModel');

const fetchResaleListings = async (req, res) => {

  try {

    const { search = '', status = '' } = req.query;

    const listings = await getAllResaleListings(search, status);

    res.json({
      success: true,
      listings,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const fetchResaleListingById = async (req, res) => {

  try {

    const listing = await getResaleListingById(req.params.id);

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: 'Resale listing not found',
      });
    }

    res.json({
      success: true,
      listing,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const changeResaleListingStatus = async (req, res) => {

  try {

    const listing = await updateResaleListingStatus(
      req.params.id,
      req.body.status
    );

    res.json({
      success: true,
      listing,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const editResaleListing = async (req, res) => {

  try {

    const listing = await updateResaleListing(
      req.params.id,
      req.body.price,
      req.body.quantity
    );

    res.json({
      success: true,
      listing,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const removeResaleListing = async (req, res) => {

  try {

    await deleteResaleListing(req.params.id);

    res.json({
      success: true,
      message: 'Resale listing deleted',
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  fetchResaleListings,
  fetchResaleListingById,
  changeResaleListingStatus,
  editResaleListing,
  removeResaleListing,
};