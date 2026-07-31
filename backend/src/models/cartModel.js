const pool = require("../config/db");

const addToCart = async ({
  userId,
  productId = null,
  resaleListingId = null,
  quantity = 1,
}) => {

  const result = await pool.query(
    `
    INSERT INTO cart_items
    (
      user_id,
      product_id,
      resale_listing_id,
      quantity
    )
    VALUES ($1,$2,$3,$4)
    RETURNING *
    `,
    [
      userId,
      productId,
      resaleListingId,
      quantity,
    ]
  );

  return result.rows[0];
};

const getUserCart = async (userId) => {

  const result = await pool.query(
    `
SELECT

c.id,
c.quantity,

c.product_id,
c.resale_listing_id,

CASE
WHEN c.resale_listing_id IS NULL
THEN 'marketplace'
ELSE 'resale'
END AS product_type,

COALESCE(p.name, rp.name) AS product_name,
COALESCE(p.image, rp.image) AS image,
COALESCE(p.price, r.price_per_unit) AS price,
COALESCE(p.stock, r.available_quantity) AS stock,

/* Marketplace */
p.farmer_id,
fu.name AS farmer_name,

/* Resale */
r.buyer_id,
su.name AS seller_name,

r.available_quantity,
r.warehouse_id,
r.description

FROM cart_items c

LEFT JOIN products p
ON c.product_id = p.id

LEFT JOIN users fu
ON p.farmer_id = fu.id

LEFT JOIN resale_listings r
ON c.resale_listing_id = r.id

LEFT JOIN users su
ON r.buyer_id = su.id

LEFT JOIN products rp
ON r.product_id = rp.id

WHERE c.user_id = $1

ORDER BY c.id DESC;
    `,
    [userId]
  );

  return result.rows;
};

const removeCartItem =
  async (cartId) => {

    const result =
      await pool.query(
        `
        DELETE FROM cart_items
        WHERE id = $1
        RETURNING *
      `,
        [cartId]
      );

    return result.rows[0];
};

const updateCartQuantity =
  async (
    cartId,
    quantity
  ) => {

    const result =
      await pool.query(
        `
        UPDATE cart_items
        SET quantity = $1
        WHERE id = $2
        RETURNING *
        `,
        [
          quantity,
          cartId,
        ]
      );

    return result.rows[0];
};

const clearUserCart = async (
  userId
) => {

  await pool.query(
    `
    DELETE FROM cart_items
    WHERE user_id = $1
    `,
    [userId]
  );

};

const cartCount = async (userId) => {

  const result = await pool.query(
    `
    SELECT COUNT(*) AS count
    FROM cart_items
    WHERE user_id = $1
    `,
    [userId]
  );

  return Number(result.rows[0].count);
};


module.exports = {
  addToCart,
  getUserCart,
  removeCartItem,
  updateCartQuantity,
  clearUserCart,
  cartCount,

};