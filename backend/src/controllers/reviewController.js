const {
createReview,
getProductReviews,
getProductAverageRating,
} = require(
"../models/reviewModel"
);

const addReview =
async (
req,
res
) => {


try {

  const {
    product_id,
    rating,
    review,
  } = req.body;

  const newReview =
    await createReview({
      buyer_id:
        req.user.id,
      product_id,
      rating,
      review,
    });

  res.status(201).json({
    success: true,
    message:
      "Review Added Successfully",
    review:
      newReview,
  });

} catch (error) {

  res.status(500).json({
    success: false,
    message:
      error.message,
  });

}


};

const fetchProductReviews =
async (
req,
res
) => {


try {

  const reviews =
    await getProductReviews(
      req.params.productId
    );

  res.status(200).json({
    success: true,
    count:
      reviews.length,
    reviews,
  });

} catch (error) {

  res.status(500).json({
    success: false,
    message:
      error.message,
  });

}


};

const fetchProductRating =
async (
req,
res
) => {


try {

  const rating =
    await getProductAverageRating(
      req.params.productId
    );

  res.status(200).json({
    success: true,
    rating,
  });

} catch (error) {

  res.status(500).json({
    success: false,
    message:
      error.message,
  });

}


};


module.exports = {
addReview,
fetchProductReviews,
fetchProductRating,
};
