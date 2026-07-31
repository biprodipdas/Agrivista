import { useEffect, useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';

import {
  getWarehouses,
  getInventory,
  adjustStock,
  markDamagedStock,
  transferStock,
} from '@/services/adminWarehouseService';

const WarehouseInventory = () => {

  const [warehouses, setWarehouses] = useState([]);
  const [inventory, setInventory] = useState([]);

  const [adjustQty, setAdjustQty] = useState('');
  const [adjustReason, setAdjustReason] = useState('');

  const [damagedQty, setDamagedQty] = useState('');
  const [damagedReason, setDamagedReason] = useState('');

  const [transferQty, setTransferQty] = useState('');
  const [fromWarehouse, setFromWarehouse] = useState('');
  const [toWarehouse, setToWarehouse] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {

    const warehouseData = await getWarehouses();
    const inventoryData = await getInventory();

    setWarehouses(warehouseData);
    setInventory(inventoryData);
  };

  const handleAdjust = async (warehouseId) => {

    if (!adjustQty) return;

    await adjustStock(
      warehouseId,
      Number(adjustQty),
      adjustReason
    );

    alert('Stock adjusted');

    setAdjustQty('');
    setAdjustReason('');

    loadData();
  };

  const handleDamaged = async (warehouseId) => {

    if (!damagedQty) return;

    await markDamagedStock(
      warehouseId,
      Number(damagedQty),
      damagedReason
    );

    alert('Damaged stock updated');

    setDamagedQty('');
    setDamagedReason('');

    loadData();
  };

  const handleTransfer = async () => {

    if (!fromWarehouse || !toWarehouse || !transferQty) {
      return;
    }

    await transferStock(
      Number(fromWarehouse),
      Number(toWarehouse),
      Number(transferQty)
    );

    alert('Stock transferred');

    setTransferQty('');
    setFromWarehouse('');
    setToWarehouse('');

    loadData();
  };

  return (
    <AdminLayout>

      <div className='space-y-8'>

        <div>

          <h1 className='text-2xl font-bold text-white mb-4'>
            Warehouse Stock
          </h1>

          <div className='overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/40'>

            <table className='min-w-full text-sm text-slate-200'>

              <thead className='bg-slate-800/70 text-slate-300'>

                <tr>

                  <th className='px-4 py-3 text-left'>Warehouse ID</th>
                  <th className='px-4 py-3 text-left'>Product</th>
                  <th className='px-4 py-3 text-left'>Batch</th>
                  <th className='px-4 py-3 text-left'>Available</th>
                  <th className='px-4 py-3 text-left'>Reserved</th>
                  <th className='px-4 py-3 text-left'>Damaged</th>
                  <th className='px-4 py-3 text-left'>Location</th>

                </tr>

              </thead>

              <tbody>

                {warehouses.map((w) => (

                  <tr
                    key={w.id}
                    className='border-t border-slate-800'
                  >

                    <td className='px-4 py-3'>#{w.id}</td>

                    <td className='px-4 py-3'>{w.product_name}</td>

                    <td className='px-4 py-3'>{w.batch_number}</td>

                    <td className='px-4 py-3 font-semibold text-emerald-400'>
                      {w.available_quantity}
                    </td>

                    <td className='px-4 py-3'>
                      {w.reserved_quantity}
                    </td>

                    <td className='px-4 py-3 text-red-400'>
                      {w.damaged_quantity}
                    </td>

                    <td className='px-4 py-3'>
                      {w.storage_location || 'N/A'}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

        <div className='grid lg:grid-cols-3 gap-6'>

          <div className='bg-slate-900/40 border border-slate-800 rounded-2xl p-6 text-white space-y-4'>

            <h2 className='text-lg font-bold'>Adjust Stock</h2>

            <select
              value={fromWarehouse}
              onChange={(e) => setFromWarehouse(e.target.value)}
              className='w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white'
            >

              <option value=''>Select Warehouse</option>

              {warehouses.map((w) => (
                <option key={w.id} value={w.id}>
                  #{w.id} - {w.product_name}
                </option>
              ))}

            </select>

            <input
              type='number'
              placeholder='Quantity (+/-)'
              value={adjustQty}
              onChange={(e) => setAdjustQty(e.target.value)}
              className='w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white'
            />

            <input
              type='text'
              placeholder='Reason'
              value={adjustReason}
              onChange={(e) => setAdjustReason(e.target.value)}
              className='w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white'
            />

            <button
              onClick={() => handleAdjust(fromWarehouse)}
              className='w-full rounded-xl bg-blue-600 hover:bg-blue-700 px-4 py-3 font-semibold text-white'
            >
              Save Adjustment
            </button>

          </div>

          <div className='bg-slate-900/40 border border-slate-800 rounded-2xl p-6 text-white space-y-4'>

            <h2 className='text-lg font-bold'>Mark Damaged</h2>

            <input
              type='number'
              placeholder='Damaged Quantity'
              value={damagedQty}
              onChange={(e) => setDamagedQty(e.target.value)}
              className='w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white'
            />

            <input
              type='text'
              placeholder='Reason'
              value={damagedReason}
              onChange={(e) => setDamagedReason(e.target.value)}
              className='w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white'
            />

            <button
              onClick={() => handleDamaged(fromWarehouse)}
              className='w-full rounded-xl bg-red-600 hover:bg-red-700 px-4 py-3 font-semibold text-white'
            >
              Mark Damaged
            </button>

          </div>

          <div className='bg-slate-900/40 border border-slate-800 rounded-2xl p-6 text-white space-y-4'>

            <h2 className='text-lg font-bold'>Transfer Stock</h2>

            <select
              value={fromWarehouse}
              onChange={(e) => setFromWarehouse(e.target.value)}
              className='w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white'
            >

              <option value=''>From Warehouse</option>

              {warehouses.map((w) => (
                <option key={w.id} value={w.id}>
                  #{w.id} - {w.product_name}
                </option>
              ))}

            </select>

            <select
              value={toWarehouse}
              onChange={(e) => setToWarehouse(e.target.value)}
              className='w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white'
            >

              <option value=''>To Warehouse</option>

              {warehouses.map((w) => (
                <option key={w.id} value={w.id}>
                  #{w.id} - {w.product_name}
                </option>
              ))}

            </select>

            <input
              type='number'
              placeholder='Transfer Quantity'
              value={transferQty}
              onChange={(e) => setTransferQty(e.target.value)}
              className='w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white'
            />

            <button
              onClick={handleTransfer}
              className='w-full rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-3 font-semibold text-white'
            >
              Transfer Stock
            </button>

          </div>

        </div>

        <div>

          <h1 className='text-2xl font-bold text-white mb-4'>
            Inventory Batches
          </h1>

          <div className='overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/40'>

            <table className='min-w-full text-sm text-slate-200'>

              <thead className='bg-slate-800/70 text-slate-300'>

                <tr>

                  <th className='px-4 py-3 text-left'>Inventory ID</th>
                  <th className='px-4 py-3 text-left'>Product</th>
                  <th className='px-4 py-3 text-left'>Buyer</th>
                  <th className='px-4 py-3 text-left'>Quantity</th>
                  <th className='px-4 py-3 text-left'>Available</th>
                  <th className='px-4 py-3 text-left'>Purchase Price</th>
                  <th className='px-4 py-3 text-left'>Status</th>

                </tr>

              </thead>

              <tbody>

                {inventory.map((item) => (

                  <tr
                    key={item.id}
                    className='border-t border-slate-800'
                  >

                    <td className='px-4 py-3'>#{item.id}</td>

                    <td className='px-4 py-3'>{item.product_name}</td>

                    <td className='px-4 py-3'>{item.buyer_name}</td>

                    <td className='px-4 py-3'>{item.quantity}</td>

                    <td className='px-4 py-3 font-semibold text-emerald-400'>
                      {item.available_quantity}
                    </td>

                    <td className='px-4 py-3'>
                      ₹{Number(item.purchase_price).toLocaleString()}
                    </td>

                    <td className='px-4 py-3 capitalize'>
                      {item.status}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </AdminLayout>
  );
};

export default WarehouseInventory;