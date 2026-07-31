const pool = require("../config/db");

// Create Negotiation Offer
const createNegotiation = async ({
  product_id,
  farmer_id,
  buyer_id,
  original_price,
  proposed_price,
  quantity,
  message,
}) => {
  const query = `
    INSERT INTO negotiations 
    (product_id, farmer_id, buyer_id, original_price, proposed_price, quantity, message)
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    RETURNING *
  `;
  const values = [
    product_id,
    farmer_id,
    buyer_id,
    original_price,
    proposed_price,
    quantity,
    message,
  ];
  const result = await pool.query(query, values);
  return result.rows[0];
};

// Get Buyer Negotiations
const getBuyerNegotiations = async (buyer_id) => {
  const query = `
    SELECT n.*, p.name as product_name, u.name as farmer_name 
    FROM negotiations n
    JOIN products p ON n.product_id = p.id
    JOIN users u ON n.farmer_id = u.id
    WHERE n.buyer_id = $1
    ORDER BY n.created_at DESC
  `;
  const result = await pool.query(query, [buyer_id]);
  return result.rows;
};

module.exports = {
  createNegotiation,
  getBuyerNegotiations,
};