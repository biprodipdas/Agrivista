import api from "@/lib/api";


export const getProductRating =
  async (productId) => {

    const response =
      await api.get(
        `/reviews/${productId}/rating`
      );

    return response.data.rating;
};

export const getProductReviews =
  async (productId) => {

    const response =
      await api.get(
        `/reviews/${productId}`
      );

    return response.data.reviews;
};

export const addReview =
  async (reviewData) => {

    const token =
      localStorage.getItem(
        "token"
      );

    const response =
      await api.post(
        "/reviews",
        reviewData,
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

    return response.data;
};