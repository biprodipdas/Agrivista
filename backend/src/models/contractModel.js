const pool = require("../config/db");

const createContract = async ({
  farmer_id,
  buyer_id,
  product_id,
  quantity,
  agreed_price,
  token_amount,
  start_date,
  expected_harvest_date,
}) => {

  const result = await pool.query(
    `
    INSERT INTO contracts
    (
      farmer_id,
      buyer_id,
      product_id,
      quantity,
      agreed_price,
      token_amount,
      start_date,
      expected_harvest_date
    )
    VALUES
    (
      $1,$2,$3,$4,$5,$6,$7,$8
    )
    RETURNING *
    `,
    [
      farmer_id,
      buyer_id,
      product_id,
      quantity,
      agreed_price,
      token_amount,
      start_date,
      expected_harvest_date,
    ]
  );

  return result.rows[0];
};

const getBuyerContracts = async (
  buyerId
) => {

  const result = await pool.query(
    `
    SELECT
      c.*,
      p.name AS product_name,
      u.name AS farmer_name

    FROM contracts c

    LEFT JOIN products p
      ON c.product_id = p.id

    LEFT JOIN users u
      ON c.farmer_id = u.id

    WHERE c.buyer_id = $1

    ORDER BY c.id DESC
    `,
    [buyerId]
  );

  return result.rows;
};

const getFarmerContracts = async (
  farmerId
) => {

  const result = await pool.query(
    `
    SELECT
      c.*,
      p.name AS product_name,
      u.name AS buyer_name

    FROM contracts c

    LEFT JOIN products p
      ON c.product_id = p.id

    LEFT JOIN users u
      ON c.buyer_id = u.id

    WHERE c.farmer_id = $1

    ORDER BY c.id DESC
    `,
    [farmerId]
  );

  return result.rows;
};

const updateContractStatus =
async (
  contractId,
  status
) => {

  const result = await pool.query(
    `
    UPDATE contracts
    SET status = $1
    WHERE id = $2
    RETURNING *
    `,
    [
      status,
      contractId,
    ]
  );

  return result.rows[0];
};

/*
=========================================
Single Contract
=========================================
*/

const getContractById = async (id) => {

    const result = await pool.query(

        `
        SELECT *

        FROM contracts

        WHERE id=$1
        `,

        [id]

    );

    return result.rows[0];

};

module.exports = {
  createContract,
  getBuyerContracts,
  getFarmerContracts,
  getContractById,
  updateContractStatus,
};