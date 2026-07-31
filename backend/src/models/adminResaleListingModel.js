const pool = require('../config/db');

/*
=========================================
All Resale Listings
=========================================
*/
const getAllResaleListings = async (
  search = '',
  status = ''
) => {

  let query = `
    SELECT
      rl.id,
      rl.price_per_unit,
      rl.quantity,
      rl.available_quantity,
      rl.status,
      rl.created_at,

      p.name AS product_name,
      p.image AS product_image,

      u.name AS buyer_name,
      u.email AS buyer_email,

      i.id AS inventory_id,

      w.id AS warehouse_id,
      w.storage_location,

      (
        SELECT COUNT(*)
        FROM resale_orders ro
        WHERE ro.resale_listing_id = rl.id
      ) AS order_count

    FROM resale_listings rl

    LEFT JOIN inventory i
      ON rl.inventory_id = i.id

    LEFT JOIN warehouse w
      ON rl.warehouse_id = w.id

    LEFT JOIN products p
      ON rl.product_id = p.id

    LEFT JOIN users u
      ON rl.buyer_id = u.id

    WHERE 1=1
  `;

  const values = [];
  let count = 1;

  if (search) {
    query += ` AND p.name ILIKE $${count}`;
    values.push(`%${search}%`);
    count++;
  }

  if (status) {
    query += ` AND rl.status = $${count}`;
    values.push(status);
    count++;
  }

  query += ` ORDER BY rl.id DESC`;

  const result = await pool.query(query, values);

  return result.rows;
};

/*
=========================================
Single Resale Listing
=========================================
*/
const getResaleListingById = async (id) => {

  const result = await pool.query(
    `
    SELECT
      rl.*,

      p.name AS product_name,
      p.image AS product_image,
      p.description,

      u.name AS buyer_name,
      u.email AS buyer_email,

      i.id AS inventory_id,
      i.available_quantity AS inventory_available_quantity,
      i.purchase_price,

      w.id AS warehouse_id,
      w.storage_location,

      (
        SELECT COUNT(*)
        FROM resale_orders ro
        WHERE ro.resale_listing_id = rl.id
      ) AS order_count

    FROM resale_listings rl

    LEFT JOIN inventory i
      ON rl.inventory_id = i.id

    LEFT JOIN warehouse w
      ON rl.warehouse_id = w.id

    LEFT JOIN products p
      ON rl.product_id = p.id

    LEFT JOIN users u
      ON rl.buyer_id = u.id

    WHERE rl.id = $1
    `,
    [id]
  );

  return result.rows[0];
};

/*
=========================================
Update Status
=========================================
*/
const updateResaleListingStatus = async (
  id,
  status
) => {

  const result = await pool.query(
    `
    UPDATE resale_listings
    SET status = $1
    WHERE id = $2
    RETURNING *
    `,
    [status, id]
  );

  return result.rows[0];
};

/*
=========================================
Update Price & Quantity
=========================================
*/
const updateResaleListing = async (
  id,
  price_per_unit,
  quantity
) => {

  const result = await pool.query(
    `
    UPDATE resale_listings
    SET
      price_per_unit = $1,
      quantity = $2
    WHERE id = $3
    RETURNING *
    `,
    [price_per_unit, quantity, id]
  );

  return result.rows[0];
};

/*
=========================================
Delete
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

  return true;
};

module.exports = {
  getAllResaleListings,
  getResaleListingById,
  updateResaleListingStatus,
  updateResaleListing,
  deleteResaleListing,
}; 