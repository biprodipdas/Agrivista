import api from "@/lib/api";





export const getWishlist =
  async () => {

    const token =
      localStorage.getItem("token");

    const response =
      await api.get(
        "/wishlist",
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

    return response.data.products;
};

export const getWishlistCount =
async () => {

  const token =
    localStorage.getItem(
      "token"
    );

  const response =
    await api.get(
      "/wishlist/count",
      {
        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      }
    );

  return response.data.count;
};



export const addToWishlist = async (productId) => {

  const token = localStorage.getItem("token");

  const response = await api.post(
    "/wishlist",
    {
      productId,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const addResaleToWishlist = async (listingId) => {

  const token = localStorage.getItem("token");

  const response = await api.post(
    "/wishlist",
    {
      resaleListingId: listingId,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const removeWishlist = async (wishlistId) => {

  const token = localStorage.getItem("token");

  const response = await api.delete(
    `/wishlist/${wishlistId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};