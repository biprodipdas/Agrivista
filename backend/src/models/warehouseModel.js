const pool = require("../config/db");

/*
=========================================
Create Warehouse Entry
=========================================
*/
const createWarehouse = async ({
  buyer_id,
  inventory_id,
  product_id,
  available_quantity,
  reserved_quantity = 0,
  damaged_quantity = 0,
  batch_number = null,
  expiry_date = null,
  storage_location = null,
}) => {
  const result = await pool.query(
    `
    INSERT INTO warehouse (
      buyer_id,
      inventory_id,
      product_id,
      available_quantity,
      reserved_quantity,
      damaged_quantity,
      batch_number,
      expiry_date,
      storage_location
    )
    VALUES (
      $1, $2, $3, $4, $5, $6, $7, $8, $9
    )
    RETURNING *
    `,
    [
      buyer_id,
      inventory_id,
      product_id,
      available_quantity,
      reserved_quantity,
      damaged_quantity,
      batch_number,
      expiry_date,
      storage_location,
    ]
  );
  return result.rows[0];
};

/*
=========================================
Get Buyer Warehouse
=========================================
*/
const getBuyerWarehouse = async (buyerId) => {
  const result = await pool.query(
    `
    SELECT
      w.*,
      i.purchase_price,
      p.name,
      p.image,
      p.unit,
      p.location,
      c.name AS category_name
    FROM warehouse w
    LEFT JOIN inventory i ON w.inventory_id = i.id
    LEFT JOIN products p ON w.product_id = p.id
    LEFT JOIN categories c ON p.category_id = c.id
    WHERE w.buyer_id = $1
    ORDER BY w.id DESC
    `,
    [buyerId]
  );
  return result.rows;
};

/*
=========================================
Get Single Warehouse Item
=========================================
*/
const getWarehouseById = async (id) => {
  const result = await pool.query(
    `
    SELECT
      w.*,
      p.name,
      p.image,
      p.unit,
      p.location,
      i.purchase_price,
      c.name AS category_name
    FROM warehouse w
    LEFT JOIN inventory i ON w.inventory_id = i.id
    LEFT JOIN products p ON w.product_id = p.id
    LEFT JOIN categories c ON p.category_id = c.id
    WHERE w.id = $1
    `,
    [id]
  );
  return result.rows[0];
};

/*
=========================================
Update Warehouse Stock
=========================================
*/
const updateWarehouseStock = async (
  warehouseId,
  {
    available_quantity,
    reserved_quantity,
    damaged_quantity,
    batch_number,
    expiry_date,
    storage_location,
  }
) => {
  const result = await pool.query(
    `
    UPDATE warehouse
    SET
      available_quantity = $1,
      reserved_quantity = $2,
      damaged_quantity = $3,
      batch_number = $4,
      expiry_date = $5,
      storage_location = $6
    WHERE id = $7
    RETURNING *
    `,
    [
      available_quantity,
      reserved_quantity,
      damaged_quantity,
      batch_number,
      expiry_date || null,
      storage_location,
      warehouseId,
    ]
  );
  return result.rows[0];
};

/*
=========================================
Reserve Stock
=========================================
*/
const reserveStock = async (warehouseId, quantity) => {
  const result = await pool.query(
    `
    UPDATE warehouse
    SET
      available_quantity = available_quantity - $1,
      reserved_quantity = reserved_quantity + $1
    WHERE id = $2
    RETURNING *
    `,
    [quantity, warehouseId]
  );
  return result.rows[0];
};

/*
=========================================
Release Reserved Stock
=========================================
*/
const releaseReservedStock = async (warehouseId, quantity) => {
  const result = await pool.query(
    `
    UPDATE warehouse
    SET
      reserved_quantity = reserved_quantity - $1
    WHERE id = $2
    RETURNING *
    `,
    [quantity, warehouseId]
  );
  return result.rows[0];
};

module.exports = {
  createWarehouse,
  getBuyerWarehouse,
  getWarehouseById,
  updateWarehouseStock,
  reserveStock,
  releaseReservedStock,
};