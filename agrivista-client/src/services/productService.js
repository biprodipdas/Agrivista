import api from "@/lib/api";

export const getProducts = async () => {
  const response = await api.get(
    "/products"
  );

  return response.data.products;
};

export const addProduct = async (
  formData
) => {

  const token =
    localStorage.getItem(
      "token"
    );

  const response =
    await api.post(
      "/products",
      formData,
      {
        headers: {
          Authorization:
            `Bearer ${token}`,
          "Content-Type":
            "multipart/form-data",
        },
      }
    );

  return response.data;
};

export const getFarmerProducts =
  async () => {

    const token =
      localStorage.getItem(
        "token"
      );

    const response =
      await api.get(
        "/farmer/products",
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

    return response.data.products;
};
export const deleteProduct =
  async (id) => {

    const token =
      localStorage.getItem(
        "token"
      );

    const response =
      await api.delete(
        `/farmer/products/${id}`,
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

    return response.data;
  };
  
  export const updateProduct =
  async (
    id,
    productData
  ) => {

    const token =
      localStorage.getItem(
        "token"
      );

    const response =
      await api.put(
        `/products/${id}`,
        productData,
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

    return response.data;
};

export const getProductById = async (
  id
) => {

  const response =
    await api.get(
      `/products/${id}`
    );

  return response.data.product;
};

export const getRelatedProducts =
  async (
    categoryId,
    productId
  ) => {

    const response =
      await api.get(
        `/related/${categoryId}/${productId}`
      );

    return response.data.products;
};
