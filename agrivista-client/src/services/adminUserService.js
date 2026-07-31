import api from '@/lib/api';

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`,
  },
});

export const getUsers = async (search = '', role = '') => {

  const res = await api.get(
    `/admin/users?search=${search}&role=${role}`,
    authHeader()
  );

  return res.data.users;
};

export const getUserById = async (id) => {

  const res = await api.get(`/admin/users/${id}`, authHeader());

  return res.data.user;
};

export const changeUserStatus = async (id, is_active) => {

  const res = await api.patch(
    `/admin/users/${id}/status`,
    { is_active },
    authHeader()
  );

  return res.data.user;
};

export const changeUserRole = async (id, role) => {

  const res = await api.patch(
    `/admin/users/${id}/role`,
    { role },
    authHeader()
  );

  return res.data.user;
};

export const deleteUser = async (id) => {

  await api.delete(`/admin/users/${id}`, authHeader());
};