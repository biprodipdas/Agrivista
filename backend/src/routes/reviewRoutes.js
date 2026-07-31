const express =
require("express");

const router =
express.Router();

const {
addReview,
fetchProductReviews,
fetchProductRating,
} = require(
"../controllers/reviewController"
);

const {
protect,
} = require(
"../middleware/authMiddleware"
);

router.post(
"/reviews",
protect,
addReview
);

router.get(
"/reviews/:productId",
fetchProductReviews
);

router.get(
"/reviews/:productId/rating",
fetchProductRating
);


module.exports =
router;
