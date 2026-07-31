import api from '@/lib/api';

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`,
  },
});

const get = async (url) => {
  const res = await api.get(url, authHeader());
  return res.data.data;
};

export const getOverview = () =>
  get('/admin/analytics/overview');

export const getRevenueTrend = () =>
  get('/admin/analytics/revenue-trend');

export const getOrdersTrend = () =>
  get('/admin/analytics/orders-trend');

export const getUserGrowth = () =>
  get('/admin/analytics/user-growth');

export const getCategorySales = () =>
  get('/admin/analytics/category-sales');

export const getTopFarmers = () =>
  get('/admin/analytics/top-farmers');

export const getTopProducts = () =>
  get('/admin/analytics/top-products');

export const getWarehouseUtilization = () =>
  get('/admin/analytics/warehouse-utilization');