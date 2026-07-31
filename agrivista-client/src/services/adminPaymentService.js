import api from '@/lib/api';

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`,
  },
});

/*
=========================================
Transaction Ledger
=========================================
*/
export const getTransactions = async () => {

  const res = await api.get(
    '/admin/transactions',
    authHeader()
  );

  return res.data.transactions;
};

/*
=========================================
Payouts
=========================================
*/
export const getPayouts = async () => {

  const res = await api.get(
    '/admin/payouts',
    authHeader()
  );

  return res.data.payouts;
};

export const approvePayout = async (id) => {

  const res = await api.patch(
    `/admin/payouts/${id}/approve`,
    {},
    authHeader()
  );

  return res.data.payout;
};

export const rejectPayout = async (
  id,
  reason
) => {

  const res = await api.patch(
    `/admin/payouts/${id}/reject`,
    { reason },
    authHeader()
  );

  return res.data.payout;
};