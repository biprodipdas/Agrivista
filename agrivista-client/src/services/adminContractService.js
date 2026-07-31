import api from '@/lib/api';

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`,
  },
});

export const getContracts = async (
  status = '',
  startDate = '',
  endDate = ''
) => {

  const res = await api.get(
    `/admin/contracts?status=${status}&startDate=${startDate}&endDate=${endDate}`,
    authHeader()
  );

  return res.data.contracts;
};

export const getContractById = async (id) => {

  const res = await api.get(
    `/admin/contracts/${id}`,
    authHeader()
  );

  return res.data;
};

export const updateContractStatus = async (
  id,
  status
) => {

  const res = await api.patch(
    `/admin/contracts/${id}/status`,
    { status },
    authHeader()
  );

  return res.data.contract;
};

export const markContractDispute = async (
  id,
  dispute_status
) => {

  const res = await api.patch(
    `/admin/contracts/${id}/dispute`,
    { dispute_status },
    authHeader()
  );

  return res.data.contract;
};