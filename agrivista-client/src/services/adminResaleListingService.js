import api from '@/lib/api';

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`,
  },
});

export const getResaleListings = async (
  search = '',
  status = ''
) => {

  const res = await api.get(
    `/admin/resale-listings?search=${search}&status=${status}`,
    authHeader()
  );

  return res.data.listings;
};

export const getResaleListingById = async (id) => {

  const res = await api.get(
    `/admin/resale-listings/${id}`,
    authHeader()
  );

  return res.data.listing;
};

export const changeResaleListingStatus = async (
  id,
  status
) => {

  const res = await api.patch(
    `/admin/resale-listings/${id}/status`,
    { status },
    authHeader()
  );

  return res.data.listing;
};

export const updateResaleListing = async (
  id,
  body
) => {

  const res = await api.put(
    `/admin/resale-listings/${id}`,
    body,
    authHeader()
  );

  return res.data.listing;
};

export const deleteResaleListing = async (id) => {

  await api.delete(
    `/admin/resale-listings/${id}`,
    authHeader()
  );
};