import api from '@/lib/api';

export const getAdminDashboard = async () => {

  const token = localStorage.getItem('token');

  const res = await api.get('/admin/dashboard', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data.stats;
};