
import api from '@/lib/api';

export const forgotPassword = async (email) => {

  const res = await api.post(
    '/auth/forgot-password',
    { email }
  );

  return res.data;
};

export const resetPassword = async (
  token,
  password
) => {

  const res = await api.post(
    `/auth/reset-password/${token}`,
    { password }
  );

  return res.data;
};

