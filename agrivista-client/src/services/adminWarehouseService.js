import api from '@/lib/api';

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`,
  },
});

/*
=========================================
Warehouses
=========================================
*/
export const getWarehouses = async () => {

  const res = await api.get(
    '/admin/warehouses',
    authHeader()
  );

  return res.data.warehouses;
};

/*
=========================================
Inventory
=========================================
*/
export const getInventory = async () => {

  const res = await api.get(
    '/admin/inventory',
    authHeader()
  );

  return res.data.inventory;
};

/*
=========================================
Adjust Stock
=========================================
*/
export const adjustStock = async (
  warehouseId,
  quantity,
  reason
) => {

  const res = await api.patch(
    `/admin/inventory/${warehouseId}/adjust`,
    { quantity, reason },
    authHeader()
  );

  return res.data;
};

/*
=========================================
Mark Damaged Stock
=========================================
*/
export const markDamagedStock = async (
  warehouseId,
  quantity,
  reason
) => {

  const res = await api.patch(
    `/admin/inventory/${warehouseId}/damaged`,
    { quantity, reason },
    authHeader()
  );

  return res.data;
};

/*
=========================================
Transfer Stock
=========================================
*/
export const transferStock = async (
  from_warehouse_id,
  to_warehouse_id,
  quantity
) => {

  const res = await api.post(
    '/admin/inventory/transfer',
    {
      from_warehouse_id,
      to_warehouse_id,
      quantity,
    },
    authHeader()
  );

  return res.data;
};