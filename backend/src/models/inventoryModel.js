const pool = require("../config/db");

// Create Inventory
const createInventory = async ({
  buyer_id,
  contract_id,
  product_id,
  quantity,
  purchase_price,
}) => {

  const result = await pool.query(
    `
    INSERT INTO inventory
    (
      buyer_id,
      contract_id,
      product_id,
      quantity,
      available_quantity,
      purchase_price
    )
    VALUES
    (
      $1,$2,$3,$4,$4,$5
    )
    RETURNING *
    `,
    [
      buyer_id,
      contract_id,
      product_id,
      quantity,
      purchase_price,
    ]
  );

  return result.rows[0];
};

// Buyer Inventory
const getBuyerInventory = async (buyerId) => {

  const result = await pool.query(
    `
    SELECT
      i.*,
      p.name,
      p.image,
      p.unit,
      p.location,
      c.name AS category_name

    FROM inventory i

    LEFT JOIN products p
      ON i.product_id = p.id

    LEFT JOIN categories c
      ON p.category_id = c.id

    WHERE i.buyer_id = $1

    ORDER BY i.id DESC
    `,
    [buyerId]
  );

  return result.rows;
};

module.exports = {
  createInventory,
  getBuyerInventory,
};