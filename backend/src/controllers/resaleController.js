const {
    createResaleListing,
    getBuyerResaleListings,
    getMarketplaceListings,
    getResaleListingById,
    updateResaleListing,
    deleteResaleListing,
} = require("../models/resaleModel");

const {
    getWarehouseById,
    reserveStock,
} = require("../models/warehouseModel");

/*
=========================================
Create Listing
=========================================
*/
const createListing = async (req, res) => {
    try {
        const {
            warehouse_id,
            quantity,
            price_per_unit,
            description,
        } = req.body;

        const warehouse = await getWarehouseById(warehouse_id);

        if (!warehouse) {
            return res.status(404).json({
                success: false,
                message: "Warehouse Item Not Found",
            });
        }

        if (Number(quantity) > Number(warehouse.available_quantity)) {
            return res.status(400).json({
                success: false,
                message: "Insufficient Warehouse Stock",
            });
        }

        const listing = await createResaleListing({
            buyer_id: req.user.id,
            warehouse_id,
            inventory_id: warehouse.inventory_id,
            product_id: warehouse.product_id,
            quantity,
            price_per_unit,
            description,
        });

        await reserveStock(warehouse.id, Number(quantity));

        res.status(201).json({
            success: true,
            message: "Listing Created Successfully",
            listing,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

/*
=========================================
Buyer Listings
=========================================
*/
const fetchBuyerListings = async (req, res) => {
    try {
        const listings = await getBuyerResaleListings(req.user.id);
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

/*
=========================================
Marketplace Listings
=========================================
*/
const fetchMarketplaceListings = async (req, res) => {
    try {
        const listings = await getMarketplaceListings();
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

/*
=========================================
Single Listing
=========================================
*/
const fetchListingById = async (req, res) => {
    try {
        const listing = await getResaleListingById(req.params.id);

        if (!listing) {
            return res.status(404).json({
                success: false,
                message: "Listing Not Found",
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

/*
=========================================
Update Listing
=========================================
*/
const editListing = async (req, res) => {
    try {
        const listing = await updateResaleListing(req.params.id, req.body);
        res.json({
            success: true,
            message: "Listing Updated",
            listing,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

/*
=========================================
Delete Listing
=========================================
*/
const removeListing = async (req, res) => {
    try {
        await deleteResaleListing(req.params.id);
        res.json({
            success: true,
            message: "Listing Deleted",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    createListing,
    fetchBuyerListings,
    fetchMarketplaceListings,
    fetchListingById,
    editListing,
    removeListing,
};