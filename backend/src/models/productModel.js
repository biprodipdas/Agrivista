const pool = require("../config/db");

const getAllProducts = async () => {
  const result = await pool.query(`
    SELECT
      p.*,
      c.name AS category_name,
      u.name AS farmer_name,
      u.phone AS farmer_phone,      
      u.address AS farmer_address,  

      COALESCE(
        ROUND(
          AVG(r.rating)::numeric,
          1
        ),
        0
      ) AS average_rating,

      COUNT(r.id) AS total_reviews

    FROM products p

    LEFT JOIN categories c
      ON p.category_id = c.id

    LEFT JOIN users u
      ON p.farmer_id = u.id

    LEFT JOIN reviews r
      ON p.id = r.product_id

    GROUP BY
      p.id,
      c.name,
      u.name,
      u.phone,    
      u.address  

    ORDER BY p.id DESC
  `);

  return result.rows;
};

const getProductById = async (id) => {
  const result = await pool.query(
    `
    SELECT
      p.*,
      c.name AS category_name,
      u.name AS farmer_name,
      u.phone AS farmer_phone,     
      u.address AS farmer_address, 

      COALESCE(
        ROUND(
          AVG(r.rating)::numeric,
          1
        ),
        0
      ) AS average_rating,

      COUNT(r.id) AS total_reviews

    FROM products p

    LEFT JOIN categories c
      ON p.category_id = c.id

    LEFT JOIN users u
      ON p.farmer_id = u.id

    LEFT JOIN reviews r
      ON p.id = r.product_id

    WHERE p.id = $1

    GROUP BY
      p.id,
      c.name,
      u.name,
      u.phone,
      u.address
    `,
    [id]
  );

  return result.rows[0];
};

const createProduct = async ({
  name,
  description,
  image,
  category_id,
  farmer_id,
  quantity,
  unit,
  price,
  stock,
  organic,
  location,
}) => {
  const result = await pool.query(
    `
    INSERT INTO products
    (
      name,
      description,
      image,
      category_id,
      farmer_id,
      quantity,
      unit,
      price,
      stock,
      organic,
      location
    )
    VALUES
    (
      $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11
    )
    RETURNING *
    `,
    [
      name,
      description,
      image,
      category_id,
      farmer_id,
      quantity,
      unit,
      price,
      stock,
      organic,
      location,
    ]
  );

  return result.rows[0];
};

const searchProducts = async ({
  search,
  category,
  organic,
}) => {

  let query = `
    SELECT
      p.*,
      c.name AS category_name,
      u.name AS farmer_name

    FROM products p

    LEFT JOIN categories c
      ON p.category_id = c.id

    LEFT JOIN users u
      ON p.farmer_id = u.id

    WHERE 1=1
  `;

  const values = [];

  if (search) {
    values.push(`%${search}%`);

    query += `
      AND (
        p.name ILIKE $${values.length}
        OR p.location ILIKE $${values.length}
      )
    `;
  }

  if (category) {
    values.push(category);

    query += `
      AND p.category_id = $${values.length}
    `;
  }

  if (organic !== undefined) {
    values.push(organic);

    query += `
      AND p.organic = $${values.length}
    `;
  }

  query += `
    ORDER BY p.id DESC
  `;

  const result = await pool.query(
    query,
    values
  );

  return result.rows;
};

const getProductsByFarmer = async (
  farmerId
) => {

  const result =
    await pool.query(
      `
      SELECT *
      FROM products
      WHERE farmer_id = $1
      ORDER BY created_at DESC
      `,
      [farmerId]
    );

  return result.rows;
};

const deleteProduct = async (
  productId,
  farmerId
) => {

  const result =
    await pool.query(
      `
      DELETE FROM products
      WHERE id = $1
      AND farmer_id = $2
      RETURNING *
      `,
      [
        productId,
        farmerId,
      ]
    );

  return result.rows[0];
};

const updateProduct = async (
  productId,
  farmerId,
  {
    name,
    description,
    category_id,
    quantity,
    unit,
    price,
    stock,
    organic,
    location,
  }
) => {

  const result =
    await pool.query(
      `
      UPDATE products
      SET
        name = $1,
        description = $2,
        category_id = $3,
        quantity = $4,
        unit = $5,
        price = $6,
        stock = $7,
        organic = $8,
        location = $9

      WHERE id = $10
      AND farmer_id = $11

      RETURNING *
      `,
      [
        name,
        description,
        category_id,
        quantity,
        unit,
        price,
        stock,
        organic,
        location,
        productId,
        farmerId,
      ]
    );

  return result.rows[0];
};

const reduceProductStock =
  async (
    productId,
    quantity
  ) => {

    const result =
      await pool.query(
        `
        UPDATE products
        SET stock =
          stock - $1
        WHERE id = $2
        RETURNING *
        `,
        [
          quantity,
          productId,
        ]
      );

    return result.rows[0];
};

const getRelatedProducts =
async (
  categoryId,
  productId
) => {

  const result =
    await pool.query(
      `
      SELECT
        p.*,
        c.name AS category_name,
        u.name AS farmer_name

      FROM products p

      LEFT JOIN categories c
      ON p.category_id = c.id

      LEFT JOIN users u
      ON p.farmer_id = u.id

      WHERE
        p.category_id = $1
      AND
        p.id != $2

      LIMIT 4
      `,
      [
        categoryId,
        productId,
      ]
    );

  return result.rows;
};


module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  searchProducts,
  getProductsByFarmer, 
  deleteProduct,
  updateProduct,
  reduceProductStock,
  getRelatedProducts,
};