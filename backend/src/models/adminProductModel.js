const pool = require('../config/db');

/*
=========================================
Get All Products
=========================================
*/
const getAllProducts = async (search = '', category = '') => {

  let query = `
    SELECT
      p.id,
      p.name,
      p.price,
      p.stock,
      p.status,
      p.image,
      p.created_at,
      c.name AS category_name,
      u.name AS farmer_name
    FROM products p
    LEFT JOIN categories c ON p.category_id = c.id
    LEFT JOIN users u ON p.farmer_id = u.id
    WHERE 1=1
  `;

  const values = [];
  let count = 1;

  if (search) {
    query += ` AND p.name ILIKE $${count}`;
    values.push(`%${search}%`);
    count++;
  }

  if (category) {
    query += ` AND c.name ILIKE $${count}`;
    values.push(category);
    count++;
  }

  query += ` ORDER BY p.id DESC`;

  const result = await pool.query(query, values);

  return result.rows;
};

/*
=========================================
Get Single Product
=========================================
*/
const getProductByIdAdmin = async (id) => {

  const result = await pool.query(
    `
    SELECT
      p.*,
      c.name AS category_name,
      u.name AS farmer_name,
      u.email AS farmer_email
    FROM products p
    LEFT JOIN categories c ON p.category_id = c.id
    LEFT JOIN users u ON p.farmer_id = u.id
    WHERE p.id = $1
    `,
    [id]
  );

  return result.rows[0];
};

/*
=========================================
Update Product Status
=========================================
*/
const updateProductStatus = async (id, status) => {

  const result = await pool.query(
    `
    UPDATE products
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
Delete Product
=========================================
*/
const deleteProductAdmin = async (id) => {

  await pool.query(
    `
    DELETE FROM products
    WHERE id = $1
    `,
    [id]
  );

  return true;
};

module.exports = {
  getAllProducts,
  getProductByIdAdmin,
  updateProductStatus,
  deleteProductAdmin,
};