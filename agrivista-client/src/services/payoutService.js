import api from '@/lib/api';

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`,
  },
});

/*
=========================================
Request Payout
=========================================
*/
export const requestPayout = async (
  amount,
  request_note
) => {

  const res = await api.post(
    '/payouts/request',
    {
      amount,
      request_note,
    },
    authHeader()
  );

  return res.data;
};

/*
=========================================
My Payouts
=========================================
*/
export const getMyPayouts = async () => {

  const res = await api.get(
    '/payouts/my',
    authHeader()
  );

  return res.data.payouts;
};