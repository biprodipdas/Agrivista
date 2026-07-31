
const pool = require('../config/db');

/*
=========================================
Overview KPIs
=========================================
*/
const getOverview = async () => {

  const revenueResult = await pool.query(
    `
    SELECT COALESCE(SUM(amount),0) AS total_revenue
    FROM payments
    WHERE LOWER(payment_status) IN ('paid', 'success')
    `
  );

  const gmvResult = await pool.query(
    `
    SELECT COALESCE(SUM(total_price),0) AS gmv
    FROM orders
    `
  );

  const ordersTodayResult = await pool.query(
    `
    SELECT COUNT(*) AS orders_today
    FROM orders
    WHERE created_at::date = CURRENT_DATE
    `
  );

  const usersResult = await pool.query(
    `
    SELECT
      COUNT(*) AS total_users,
      COUNT(*) FILTER (WHERE role = 'farmer') AS farmers,
      COUNT(*) FILTER (WHERE role = 'buyer') AS buyers,
      COUNT(*) FILTER (WHERE role = 'consumer') AS consumers
    FROM users
    `
  );

  const inventoryValueResult = await pool.query(
    `
    SELECT COALESCE(
      SUM(
        COALESCE(available_quantity,0)::numeric *
        COALESCE(purchase_price,0)::numeric
      ),
      0
    ) AS inventory_value
    FROM inventory
    `
  );

  const warehouseUtilResult = await pool.query(
    `
    SELECT COALESCE(
      ROUND(
        AVG(
          CASE
            WHEN (available_quantity + reserved_quantity) = 0
              THEN 0
            ELSE (
              available_quantity::numeric /
              (available_quantity + reserved_quantity)
            ) * 100
          END
        ),
        2
      ),
      0
    ) AS utilization
    FROM warehouse
    `
  );

  const totalRevenue = Number(revenueResult.rows[0].total_revenue || 0);
  const gmv = Number(gmvResult.rows[0].gmv || 0);

  return {
    total_revenue: totalRevenue,
    gmv,
    platform_commission: Number((totalRevenue * 0.08).toFixed(2)),
    orders_today: Number(ordersTodayResult.rows[0].orders_today || 0),
    active_users: Number(usersResult.rows[0].total_users || 0),
    active_farmers: Number(usersResult.rows[0].farmers || 0),
    active_buyers: Number(usersResult.rows[0].buyers || 0),
    active_consumers: Number(usersResult.rows[0].consumers || 0),
    inventory_value: Number(inventoryValueResult.rows[0].inventory_value || 0),
    warehouse_utilization: Number(warehouseUtilResult.rows[0].utilization || 0),
  };
};
/*
=========================================
Revenue Trend (Last 6 Months)
=========================================
*/
const getRevenueTrend = async () => {

  const result = await pool.query(
    `
    SELECT
      TO_CHAR(transaction_date, 'Mon') AS month,
      SUM(amount) AS revenue
    FROM payments
    WHERE payment_status = 'success'
      AND transaction_date >= DATE_TRUNC('month', CURRENT_DATE) - INTERVAL '5 months'
    GROUP BY DATE_TRUNC('month', transaction_date), TO_CHAR(transaction_date, 'Mon')
    ORDER BY DATE_TRUNC('month', transaction_date)
    `
  );

  return result.rows;
};

/*
=========================================
Orders Trend (Last 6 Months)
=========================================
*/
const getOrdersTrend = async () => {

  const result = await pool.query(
    `
    SELECT
      TO_CHAR(created_at, 'Mon') AS month,
      COUNT(*) AS orders
    FROM orders
    WHERE created_at >= DATE_TRUNC('month', CURRENT_DATE) - INTERVAL '5 months'
    GROUP BY DATE_TRUNC('month', created_at), TO_CHAR(created_at, 'Mon')
    ORDER BY DATE_TRUNC('month', created_at)
    `
  );

  return result.rows;
};

/*
=========================================
User Growth (Last 6 Months)
=========================================
*/
const getUserGrowth = async () => {

  const result = await pool.query(
    `
    SELECT
      TO_CHAR(created_at, 'Mon') AS month,
      COUNT(*) AS users
    FROM users
    WHERE created_at >= DATE_TRUNC('month', CURRENT_DATE) - INTERVAL '5 months'
    GROUP BY DATE_TRUNC('month', created_at), TO_CHAR(created_at, 'Mon')
    ORDER BY DATE_TRUNC('month', created_at)
    `
  );

  return result.rows;
};

/*
=========================================
Category Sales
=========================================
*/
const getCategorySales = async () => {

  const result = await pool.query(
    `
    SELECT
      c.name AS category,
      COALESCE(SUM(o.total_price),0) AS sales
    FROM orders o
    LEFT JOIN products p
      ON o.product_id = p.id
    LEFT JOIN categories c
      ON p.category_id = c.id
    GROUP BY c.name
    ORDER BY sales DESC
    `
  );

  return result.rows;
};

/*
=========================================
Top Farmers
=========================================
*/
const getTopFarmers = async () => {

  const result = await pool.query(
    `
    SELECT
      u.id,
      u.name,
      COALESCE(SUM(o.total_price),0) AS sales
    FROM orders o
    LEFT JOIN users u
      ON o.farmer_id = u.id
    GROUP BY u.id, u.name
    ORDER BY sales DESC
    LIMIT 5
    `
  );

  return result.rows;
};

/*
=========================================
Top Products
=========================================
*/
const getTopProducts = async () => {

  const result = await pool.query(
    `
    SELECT
      p.id,
      p.name,
      COALESCE(SUM(o.total_price),0) AS sales
    FROM orders o
    LEFT JOIN products p
      ON o.product_id = p.id
    GROUP BY p.id, p.name
    ORDER BY sales DESC
    LIMIT 5
    `
  );

  return result.rows;
};

/*
=========================================
Warehouse Utilization
=========================================
*/
const getWarehouseUtilization = async () => {

  const result = await pool.query(
    `
    SELECT
      id,
      COALESCE(storage_location, 'Warehouse') AS storage_location,
      COALESCE(available_quantity,0) AS available_quantity,
      COALESCE(reserved_quantity,0) AS reserved_quantity,
      CASE
        WHEN (COALESCE(available_quantity,0) + COALESCE(reserved_quantity,0)) = 0
          THEN 0
        ELSE ROUND(
          COALESCE(available_quantity,0)::numeric /
          (COALESCE(available_quantity,0) + COALESCE(reserved_quantity,0))
          * 100,
          2
        )
      END AS utilization
    FROM warehouse
    ORDER BY id DESC
    `
  );

  return result.rows;
};

module.exports = {
  getOverview,
  getRevenueTrend,
  getOrdersTrend,
  getUserGrowth,
  getCategorySales,
  getTopFarmers,
  getTopProducts,
  getWarehouseUtilization,
};

