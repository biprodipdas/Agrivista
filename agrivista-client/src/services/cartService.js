import api from "@/lib/api";

export const addToCart = async (
  productId
) => {

  const token =
    localStorage.getItem(
      "token"
    );

  const response =
    await api.post(
      "/cart",
      {
        productId,
      },
      {
        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      }
    );
 
  return response.data;
};

export const getCart =
  async () => {

    const token =
      localStorage.getItem(
        "token"
      );

    const response =
      await api.get(
        "/cart",
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );
    

    return response.data.cart;
};

export const removeCartItem =
  async (cartId) => {

    const token =
      localStorage.getItem(
        "token"
      );

    const response =
      await api.delete(
        `/cart/${cartId}`,
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

    return response.data;
};

export const updateCartQuantity =
  async (
    cartId,
    quantity
  ) => {

    const token =
      localStorage.getItem(
        "token"
      );

    const response =
      await api.put(
        `/cart/${cartId}`,
        { quantity },
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

    return response.data;
};

export const clearCart =
  async () => {

    const token =
      localStorage.getItem(
        "token"
      );

    const response =
      await api.delete(
        "/cart/clear",
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

    return response.data;
};

export const addResaleToCart = async (
    listingId,
    quantity = 1
) => {

    const token = localStorage.getItem("token");

    const response = await api.post(
        "/cart",
        {
            resaleListingId: listingId,
            quantity,
        },
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return response.data;
};
