const pool = require('../config/db');

/*
=========================================
All Orders
=========================================
*/
const getAllOrders = async (
  search = '',
  status = ''
) => {

  let query = `
    SELECT
      o.*,

      p.name AS product_name,
      p.image AS product_image,

      c.name AS consumer_name,
      c.email AS consumer_email,
      c.phone AS consumer_phone,

      f.name AS farmer_name,
      f.email AS farmer_email

    FROM orders o

    LEFT JOIN products p
      ON o.product_id = p.id

    LEFT JOIN users c
      ON o.consumer_id = c.id

    LEFT JOIN users f
      ON o.farmer_id = f.id

    WHERE 1=1
  `;

  const values = [];
  let count = 1;

  if (search) {
    query += `
      AND (
        LOWER(c.name) LIKE LOWER($${count})
        OR LOWER(c.email) LIKE LOWER($${count})
        OR LOWER(p.name) LIKE LOWER($${count})
        OR CAST(o.id AS TEXT) LIKE $${count}
      )
    `;
    values.push(`%${search}%`);
    count++;
  }

  if (status) {
    query += ` AND LOWER(o.order_status) = LOWER($${count})`;
    values.push(status);
    count++;
  }

  query += ` ORDER BY o.id DESC`;

  const result = await pool.query(query, values);

  return result.rows;
};

/*
=========================================
Single Order
=========================================
*/
const getOrderById = async (id) => {

  const result = await pool.query(
    `
    SELECT
      o.*,

      p.name AS product_name,
      p.image AS product_image,

      c.name AS consumer_name,
      c.email AS consumer_email,
      c.phone AS consumer_phone,

      f.name AS farmer_name,
      f.email AS farmer_email

    FROM orders o

    LEFT JOIN products p
      ON o.product_id = p.id

    LEFT JOIN users c
      ON o.consumer_id = c.id

    LEFT JOIN users f
      ON o.farmer_id = f.id

    WHERE o.id = $1
    `,
    [id]
  );

  return result.rows[0];
};

/*
=========================================
Update Order Status
=========================================
*/
const updateOrderStatus = async (
  id,
  order_status
) => {

  const result = await pool.query(
    `
    UPDATE orders
    SET order_status = $1
    WHERE id = $2
    RETURNING *
    `,
    [order_status, id]
  );

  return result.rows[0];
};

/*
=========================================
Update Tracking
=========================================
*/
const updateOrderTracking = async (
  id,
  courier_name,
  tracking_number
) => {

  const result = await pool.query(
    `
    UPDATE orders
    SET
      courier_name = $1,
      tracking_number = $2
    WHERE id = $3
    RETURNING *
    `,
    [courier_name, tracking_number, id]
  );

  return result.rows[0];
};

/*
=========================================
Cancel Order
=========================================
*/
const cancelOrder = async (id) => {

  const result = await pool.query(
    `
    UPDATE orders
    SET order_status = 'cancelled'
    WHERE id = $1
    RETURNING *
    `,
    [id]
  );

  return result.rows[0];
};

/*
=========================================
Approve Refund
=========================================
*/
const refundOrder = async (id) => {

  const result = await pool.query(
    `
    UPDATE orders
    SET
      refund_status = 'approved',
      payment_status = 'refunded'
    WHERE id = $1
    RETURNING *
    `,
    [id]
  );

  return result.rows[0];
};

module.exports = {
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  updateOrderTracking,
  cancelOrder,
  refundOrder,
};