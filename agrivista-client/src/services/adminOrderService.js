import api from '@/lib/api';

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`,
  },
});

export const getOrders = async (
  search = '',
  status = ''
) => {

  const res = await api.get(
    `/admin/orders?search=${search}&status=${status}`,
    authHeader()
  );

  return res.data.orders;
};

export const getOrderById = async (id) => {

  const res = await api.get(
    `/admin/orders/${id}`,
    authHeader()
  );

  return res.data.order;
};

export const updateOrderStatus = async (
  id,
  order_status
) => {

  const res = await api.patch(
    `/admin/orders/${id}/status`,
    { order_status },
    authHeader()
  );

  return res.data.order;
};

export const updateTracking = async (
  id,
  courier_name,
  tracking_number
) => {

  const res = await api.patch(
    `/admin/orders/${id}/tracking`,
    { courier_name, tracking_number },
    authHeader()
  );

  return res.data.order;
};

export const cancelOrder = async (id) => {

  const res = await api.patch(
    `/admin/orders/${id}/cancel`,
    {},
    authHeader()
  );

  return res.data.order;
};

export const refundOrder = async (id) => {

  const res = await api.patch(
    `/admin/orders/${id}/refund`,
    {},
    authHeader()
  );

  return res.data.order;
};