const pool = require('../config/db');

/*
=========================================
Payment Accounts
=========================================
*/
const getPaymentAccounts = async () => {

  const result = await pool.query(
    `
    SELECT
      pa.id,
      pa.account_holder_name,
      pa.bank_name,
      pa.account_number,
      pa.ifsc_code,
      pa.branch_name,
      pa.verification_status,
      pa.created_at,

      u.id AS user_id,
      u.name AS user_name,
      u.email AS user_email,
      u.role AS user_role

    FROM payment_accounts pa

    LEFT JOIN users u
      ON pa.user_id = u.id

    ORDER BY pa.id DESC
    `
  );

  return result.rows;
};

const verifyPaymentAccount = async (
  id,
  adminId
) => {

  const result = await pool.query(
    `
    UPDATE payment_accounts
    SET
      verification_status = 'verified',
      verified_by = $1,
      verified_at = CURRENT_TIMESTAMP
    WHERE id = $2
    RETURNING *
    `,
    [adminId, id]
  );

  return result.rows[0];
};

/*
=========================================
Payouts
=========================================
*/
const getPayouts = async () => {

  const result = await pool.query(
    `
    SELECT
      p.id,
      p.amount,
      p.payout_status,
      p.request_note,
      p.rejection_reason,
      p.created_at,

      u.id AS user_id,
      u.name AS user_name,
      u.email AS user_email,
      u.role AS user_role,

      pa.bank_name,
      pa.account_number,
      pa.ifsc_code

    FROM payouts p

    LEFT JOIN users u
      ON p.user_id = u.id

    LEFT JOIN payment_accounts pa
      ON p.payment_account_id = pa.id

    ORDER BY p.id DESC
    `
  );

  return result.rows;
};

const approvePayout = async (
  id,
  adminId
) => {

  const result = await pool.query(
    `
    UPDATE payouts
    SET
      payout_status = 'approved',
      approved_by = $1,
      approved_at = CURRENT_TIMESTAMP,
      rejection_reason = NULL
    WHERE id = $2
    RETURNING *
    `,
    [adminId, id]
  );

  return result.rows[0];
};

const rejectPayout = async (
  id,
  reason,
  adminId
) => {

  const result = await pool.query(
    `
    UPDATE payouts
    SET
      payout_status = 'rejected',
      rejection_reason = $1,
      rejected_by = $2,
      rejected_at = CURRENT_TIMESTAMP
    WHERE id = $3
    RETURNING *
    `,
    [reason, adminId, id]
  );

  return result.rows[0];
};

/*
=========================================
Transaction Ledger
=========================================
*/
const getTransactionLedger = async () => {

  const result = await pool.query(
    `
    SELECT
      p.id,
      p.payment_type,
      p.amount,
      p.payment_method,
      p.payment_status,
      p.transaction_date,
      p.order_id,
      p.contract_id,
      p.warehouse_id,

      b.name AS buyer_name,
      f.name AS farmer_name,
      c.name AS consumer_name

    FROM payments p

    LEFT JOIN users b
      ON p.buyer_id = b.id

    LEFT JOIN users f
      ON p.farmer_id = f.id

    LEFT JOIN users c
      ON p.consumer_id = c.id

    ORDER BY p.id DESC
    `
  );

  return result.rows;
};

module.exports = {
  getPaymentAccounts,
  verifyPaymentAccount,
  getPayouts,
  approvePayout,
  rejectPayout,
  getTransactionLedger,
};