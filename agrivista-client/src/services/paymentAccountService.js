import api from '@/lib/api';

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`,
  },
});

/*
=========================================
Get My Payment Account
=========================================
*/
export const getMyPaymentAccount = async () => {

  const res = await api.get(
    '/payments/account/me',
    authHeader()
  );

  return res.data.account;
};

/*
=========================================
Create Payment Account
=========================================
*/
export const createPaymentAccount = async (formData) => {

  const res = await api.post(
    '/payments/account',
    formData,
    authHeader()
  );

  return res.data.account;
};