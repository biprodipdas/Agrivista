const pool = require('../config/db');

/*
=========================================
All Contracts
=========================================
*/
const getAllContracts = async (
  status = '',
  startDate = '',
  endDate = ''
) => {

  let query = `
    SELECT
      c.*,

      p.name AS product_name,

      f.name AS farmer_name,
      f.email AS farmer_email,

      b.name AS buyer_name,
      b.email AS buyer_email

    FROM contracts c

    LEFT JOIN products p
      ON c.product_id = p.id

    LEFT JOIN users f
      ON c.farmer_id = f.id

    LEFT JOIN users b
      ON c.buyer_id = b.id

    WHERE 1=1
  `;

  const values = [];
  let count = 1;

  if (status) {
    query += ` AND LOWER(c.status) = LOWER($${count})`;
    values.push(status);
    count++;
  }

  if (startDate) {
    query += ` AND c.created_at::date >= $${count}`;
    values.push(startDate);
    count++;
  }

  if (endDate) {
    query += ` AND c.created_at::date <= $${count}`;
    values.push(endDate);
    count++;
  }

  query += ` ORDER BY c.id DESC`;

  const result = await pool.query(query, values);

  return result.rows;
};

/*
=========================================
Single Contract
=========================================
*/
const getContractById = async (id) => {

  const result = await pool.query(
    `
    SELECT
      c.*,

      p.name AS product_name,
      p.image AS product_image,

      f.name AS farmer_name,
      f.email AS farmer_email,

      b.name AS buyer_name,
      b.email AS buyer_email

    FROM contracts c

    LEFT JOIN products p
      ON c.product_id = p.id

    LEFT JOIN users f
      ON c.farmer_id = f.id

    LEFT JOIN users b
      ON c.buyer_id = b.id

    WHERE c.id = $1
    `,
    [id]
  );

  return result.rows[0];
};

/*
=========================================
Negotiation History
=========================================
*/
const getNegotiationHistory = async (productId) => {

  const result = await pool.query(
    `
    SELECT
      n.*,
      u.name AS farmer_name

    FROM negotiations n

    LEFT JOIN users u
      ON n.farmer_id = u.id

    WHERE n.product_id = $1

    ORDER BY n.created_at ASC
    `,
    [productId]
  );

  return result.rows;
};

/*
=========================================
Update Contract Status
=========================================
*/
const updateContractStatus = async (
  id,
  status
) => {

  const result = await pool.query(
    `
    UPDATE contracts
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
Mark Dispute
=========================================
*/
const markContractDispute = async (
  id,
  dispute_status
) => {

  const result = await pool.query(
    `
    UPDATE contracts
    SET dispute_status = $1
    WHERE id = $2
    RETURNING *
    `,
    [dispute_status, id]
  );

  return result.rows[0];
};

module.exports = {
  getAllContracts,
  getContractById,
  getNegotiationHistory,
  updateContractStatus,
  markContractDispute,
};