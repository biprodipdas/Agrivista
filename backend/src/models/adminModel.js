const pool = require('../config/db');

const getDashboardStats = async () => {

  const result = await pool.query(
    `
    SELECT
      (SELECT COUNT(*) FROM users) AS total_users,

      (SELECT COUNT(*) FROM products) AS total_products,

      (SELECT COUNT(*) FROM contracts) AS total_contracts,

      (SELECT COUNT(*) FROM orders) AS total_orders,

      (
        SELECT COALESCE(SUM(amount),0)
        FROM payments
        WHERE LOWER(payment_status) IN ('paid', 'success')
      ) AS total_revenue
    `
  );

  return result.rows[0];
};

module.exports = {
  getDashboardStats,
};