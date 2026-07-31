const pool = require('../config/db');

/*
=========================================
Create Payout Request
=========================================
*/
const createPayoutRequest = async (
  userId,
  amount,
  request_note
) => {

  // Get verified payment account
  const accountResult = await pool.query(
    `
    SELECT *
    FROM payment_accounts
    WHERE user_id = $1
      AND verification_status = 'verified'
    ORDER BY id DESC
    LIMIT 1
    `,
    [userId]
  );

  if (accountResult.rows.length === 0) {
    throw new Error('No verified bank account found');
  }

  const account = accountResult.rows[0];

  const result = await pool.query(
    `
    INSERT INTO payouts (
      user_id,
      payment_account_id,
      amount,
      request_note
    )
    VALUES ($1,$2,$3,$4)
    RETURNING *
    `,
    [
      userId,
      account.id,
      amount,
      request_note,
    ]
  );

  return result.rows[0];
};

/*
=========================================
My Payout Requests
=========================================
*/
const getMyPayoutRequests = async (userId) => {

  const result = await pool.query(
    `
    SELECT
      p.*,
      pa.bank_name,
      pa.account_number
    FROM payouts p
    LEFT JOIN payment_accounts pa
      ON p.payment_account_id = pa.id
    WHERE p.user_id = $1
    ORDER BY p.id DESC
    `,
    [userId]
  );

  return result.rows;
};

module.exports = {
  createPayoutRequest,
  getMyPayoutRequests,
};