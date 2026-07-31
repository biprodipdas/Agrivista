const pool = require('../config/db');

const createPaymentAccount = async (
  userId,
  account_holder_name,
  bank_name,
  account_number,
  ifsc_code,
  branch_name
) => {

  const result = await pool.query(
    `
    INSERT INTO payment_accounts (
      user_id,
      account_holder_name,
      bank_name,
      account_number,
      ifsc_code,
      branch_name
    )
    VALUES ($1,$2,$3,$4,$5,$6)
    RETURNING *
    `,
    [
      userId,
      account_holder_name,
      bank_name,
      account_number,
      ifsc_code,
      branch_name,
    ]
  );

  return result.rows[0];
};

const getMyPaymentAccount = async (userId) => {

  const result = await pool.query(
    `
    SELECT *
    FROM payment_accounts
    WHERE user_id = $1
    ORDER BY id DESC
    LIMIT 1
    `,
    [userId]
  );

  return result.rows[0];
};

module.exports = {
  createPaymentAccount,
  getMyPaymentAccount,
};