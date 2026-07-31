const pool = require("../config/db");

const addWishlist = async ({
    userId,
    productId = null,
    resaleListingId = null,
}) => {

    const result = await pool.query(
        `
        INSERT INTO wishlist
        (
            user_id,
            product_id,
            resale_listing_id
        )
        VALUES($1,$2,$3)
        RETURNING *
        `,
        [
            userId,
            productId,
            resaleListingId,
        ]
    );

    return result.rows[0];
};

const removeWishlist = async (wishlistId) => {

  const result = await pool.query(
    `
    DELETE FROM wishlist
    WHERE id = $1
    RETURNING *
    `,
    [wishlistId]
  );

  return result.rows[0];
};

const getWishlistProducts = async (userId) => {

  const result = await pool.query(
    `
    SELECT

      w.id,
      w.product_id,
      w.resale_listing_id,

      COALESCE(p.name, rp.name) AS product_name,
      COALESCE(p.image, rp.image) AS image,
      COALESCE(p.price, r.price_per_unit) AS price,

      c.name AS category_name,
      u.name AS farmer_name,

      r.available_quantity,
      r.price_per_unit

    FROM wishlist w

    LEFT JOIN products p
      ON w.product_id = p.id

    LEFT JOIN resale_listings r
      ON w.resale_listing_id = r.id

    LEFT JOIN products rp
      ON r.product_id = rp.id

    LEFT JOIN categories c
      ON p.category_id = c.id

    LEFT JOIN users u
      ON p.farmer_id = u.id

    WHERE w.user_id = $1

    ORDER BY w.id DESC
    `,
    [userId]
  );

  return result.rows;
};

const wishlistCount =
async (userId) => {

  const result =
    await pool.query(
      `
      SELECT COUNT(*) as count
      FROM wishlist
      WHERE user_id = $1
      `,
      [userId]
    );

  return Number(
    result.rows[0].count
  );
};


module.exports = {
  addWishlist,
  removeWishlist,
  getWishlistProducts,
   wishlistCount,
};