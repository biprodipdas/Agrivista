const express = require("express");

const router = express.Router();

const {

    createListing,

    fetchBuyerListings,

    fetchMarketplaceListings,

    fetchListingById,

    editListing,

    removeListing,

} = require("../controllers/resaleController");

const {

    protect,

} = require("../middleware/authMiddleware");

/*
=========================================
Create Listing
POST
/api/resale
=========================================
*/

router.post(

    "/",

    protect,

    createListing

);

/*
=========================================
Buyer Listings
GET
/api/resale/buyer
=========================================
*/

router.get(

    "/buyer",

    protect,

    fetchBuyerListings

);

/*
=========================================
Marketplace Listings
GET
/api/resale
=========================================
*/

router.get(

    "/",

    fetchMarketplaceListings

);

/*
=========================================
Single Listing
GET
/api/resale/:id
=========================================
*/

router.get(

    "/:id",

    fetchListingById

);

/*
=========================================
Update Listing
PUT
/api/resale/:id
=========================================
*/

router.put(

    "/:id",

    protect,

    editListing

);

/*
=========================================
Delete Listing
DELETE
/api/resale/:id
=========================================
*/

router.delete(

    "/:id",

    protect,

    removeListing

);

module.exports = router;