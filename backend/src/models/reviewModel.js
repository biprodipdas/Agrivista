const pool = require("../config/db");

const createReview =
async ({
buyer_id,
product_id,
rating,
review,
}) => {


const result =
  await pool.query(
    `
    INSERT INTO reviews
    (
      buyer_id,
      product_id,
      rating,
      review
    )
    VALUES
    (
      $1,$2,$3,$4
    )
    RETURNING *
    `,
    [
      buyer_id,
      product_id,
      rating,
      review,
    ]
  );

return result.rows[0];


};

const getProductReviews =
async (
productId
) => {


const result =
  await pool.query(
    `
    SELECT
      r.*,
      u.name AS buyer_name

    FROM reviews r

    JOIN users u
    ON r.buyer_id = u.id

    WHERE r.product_id = $1

    ORDER BY r.id DESC
    `,
    [productId]
  );

return result.rows;


};

const getProductAverageRating =
async (
productId
) => {


const result =
  await pool.query(
    `
    SELECT

    ROUND(
      AVG(rating)::numeric,
      1
    ) AS average_rating,

    COUNT(*) AS total_reviews

    FROM reviews

    WHERE product_id = $1
    `,
    [productId]
  );

return result.rows[0];


};



module.exports = {
createReview,
getProductReviews,
getProductAverageRating,
};
