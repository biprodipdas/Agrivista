const pool = require("../config/db");

const getPlatformStats = async () => {
  const result = await pool.query(`
    SELECT 
      (SELECT COUNT(*)::int FROM users WHERE LOWER(role) = 'farmer') AS total_farmers,
      (SELECT COUNT(*)::int FROM users WHERE LOWER(role) = 'buyer') AS total_buyers,
      (SELECT COUNT(*)::int FROM orders) AS total_orders
  `);
  
  return result.rows[0];
};

module.exports = { getPlatformStats };