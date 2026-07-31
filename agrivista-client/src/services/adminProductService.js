import api from '@/lib/api';

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`,
  },
});

export const getProducts = async (search = '', category = '') => {

  const res = await api.get(
    `/admin/products?search=${search}&category=${category}`,
    authHeader()
  );

  return res.data.products;
};

export const getProductById = async (id) => {

  const res = await api.get(`/admin/products/${id}`, authHeader());

  return res.data.product;
};

export const changeProductStatus = async (id, status) => {

  const res = await api.patch(
    `/admin/products/${id}/status`,
    { status },
    authHeader()
  );

  return res.data.product;
};

export const deleteProduct = async (id) => {

  await api.delete(`/admin/products/${id}`, authHeader());
};