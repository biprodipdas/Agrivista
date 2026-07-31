const pool = require("../config/db");

/*
=========================================
Create Resale Listing
=========================================
*/
const createResaleListing = async ({
    buyer_id,
    warehouse_id,
    inventory_id,
    product_id,
    quantity,
    price_per_unit,
    description,
}) => {
    const result = await pool.query(
        `
        INSERT INTO resale_listings (
            buyer_id,
            warehouse_id,
            inventory_id,
            product_id,
            quantity,
            available_quantity,
            price_per_unit,
            description
        )
        VALUES (
            $1, $2, $3, $4, $5, $5, $6, $7
        )
        RETURNING *
        `,
        [
            buyer_id,
            warehouse_id,
            inventory_id,
            product_id,
            quantity,
            price_per_unit,
            description,
        ]
    );
    return result.rows[0];
};

/*
=========================================
Buyer Listings
=========================================
*/
const getBuyerResaleListings = async (buyerId) => {
    const result = await pool.query(
        `
        SELECT
            r.*,
            p.name,
            p.image,
            p.unit,
            c.name AS category_name
        FROM resale_listings r
        LEFT JOIN products p ON r.product_id = p.id
        LEFT JOIN categories c ON p.category_id = c.id
        WHERE r.buyer_id = $1
        ORDER BY r.id DESC
        `,
        [buyerId]
    );
    return result.rows;
};

/*
=========================================
All Available Listings
=========================================
*/
const getMarketplaceListings = async () => {
    const result = await pool.query(
        `
        SELECT
            r.*,
            p.name,
            p.image,
            p.unit,
            p.location,
            c.name AS category_name,
            u.name AS seller_name
        FROM resale_listings r
        LEFT JOIN products p ON r.product_id = p.id
        LEFT JOIN users u ON r.buyer_id = u.id
        LEFT JOIN categories c ON p.category_id = c.id
        WHERE r.status = 'Available'
        ORDER BY r.id DESC
        `
    );
    return result.rows;
};

/*
=========================================
Single Listing
=========================================
*/
const getResaleListingById = async (id) => {

    const result = await pool.query(
        `
        SELECT

            r.*,

            p.name,
            p.image,
            p.unit,
            p.location,

            c.name AS category_name,

            u.name AS seller_name

        FROM resale_listings r

        LEFT JOIN products p
            ON r.product_id = p.id

        LEFT JOIN categories c
            ON p.category_id = c.id

        LEFT JOIN users u
            ON r.buyer_id = u.id

        WHERE r.id = $1
        `,
        [id]
    );

    return result.rows[0];

};

/*
=========================================
Update Listing
=========================================
*/
const updateResaleListing = async (
    id,
    {
        quantity,
        available_quantity,
        price_per_unit,
        description,
        status
    }
) => {
    const result = await pool.query(
        `
        UPDATE resale_listings
        SET
            quantity = $1,
            available_quantity = $2,
            price_per_unit = $3,
            description = $4,
            status = $5
        WHERE id = $6
        RETURNING *
        `,
        [
            quantity,
            available_quantity,
            price_per_unit,
            description,
            status,
            id
        ]
    );
    return result.rows[0];
};

/*
=========================================
Delete Listing
=========================================
*/
const deleteResaleListing = async (id) => {
    await pool.query(
        `
        DELETE FROM resale_listings
        WHERE id = $1
        `,
        [id]
    );
};

/*
=========================================
Reduce Listing Quantity
=========================================
*/
const reduceListingQuantity = async (listingId, quantity) => {
    const result = await pool.query(
        `
        UPDATE resale_listings
        SET
            available_quantity = available_quantity - $1
        WHERE id = $2
        RETURNING *
        `,
        [
            quantity,
            listingId
        ]
    );
    return result.rows[0];
};

module.exports = {
    createResaleListing,
    getBuyerResaleListings,
    getMarketplaceListings,
    getResaleListingById,
    updateResaleListing,
    deleteResaleListing,
    reduceListingQuantity,
};