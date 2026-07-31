import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '@/components/admin/AdminLayout';
import {
  getOrders,
  updateOrderStatus,
  cancelOrder,
  refundOrder,
} from '@/services/adminOrderService';

const Orders = () => {

  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    loadOrders();
  }, [search, status]);

  const loadOrders = async () => {
    const data = await getOrders(search, status);
    setOrders(data);
  };

  const changeStatus = async (id, value) => {
    await updateOrderStatus(id, value);
    loadOrders();
  };

  const cancel = async (id) => {
    if (!window.confirm('Cancel this order?')) return;
    await cancelOrder(id);
    loadOrders();
  };

  const refund = async (id) => {
    if (!window.confirm('Approve refund for this order?')) return;
    await refundOrder(id);
    loadOrders();
  };

  return (
    <AdminLayout>

      <div className='flex flex-col md:flex-row gap-4 mb-6'>

        <input
          type='text'
          placeholder='Search orders'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className='flex-1 rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white'
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className='rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white'
        >

          <option value=''>All Status</option>
          <option value='pending'>Pending</option>
          <option value='processing'>Processing</option>
          <option value='shipped'>Shipped</option>
          <option value='delivered'>Delivered</option>
          <option value='cancelled'>Cancelled</option>

        </select>

      </div>

      <div className='overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/40'>

        <table className='min-w-full text-sm text-slate-200'>

          <thead className='bg-slate-800/70 text-slate-300'>

            <tr>

              <th className='px-4 py-3 text-left'>ID</th>
              <th className='px-4 py-3 text-left'>Customer</th>
              <th className='px-4 py-3 text-left'>Product</th>
              <th className='px-4 py-3 text-left'>Total</th>
              <th className='px-4 py-3 text-left'>Status</th>
              <th className='px-4 py-3 text-left'>Refund</th>
              <th className='px-4 py-3 text-left'>Actions</th>

            </tr>

          </thead>

          <tbody>

            {orders.map((order) => (

              <tr key={order.id} className='border-t border-slate-800'>

                <td className='px-4 py-3'>#{order.id}</td>

                <td className='px-4 py-3'>

                  <div className='font-semibold'>{order.consumer_name}</div>

                  <div className='text-xs text-slate-400'>
                    {order.consumer_email}
                  </div>

                </td>

                <td className='px-4 py-3'>{order.product_name}</td>

                <td className='px-4 py-3 font-semibold'>
                  ₹{Number(order.total_price).toLocaleString()}
                </td>

                <td className='px-4 py-3'>

                  <select
                    value={order.order_status}
                    onChange={(e) => changeStatus(order.id, e.target.value)}
                    className='rounded-lg bg-slate-800 border border-slate-700 px-2 py-1 text-white'
                  >

                    <option value='pending'>Pending</option>
                    <option value='processing'>Processing</option>
                    <option value='shipped'>Shipped</option>
                    <option value='delivered'>Delivered</option>
                    <option value='cancelled'>Cancelled</option>

                  </select>

                </td>

                <td className='px-4 py-3'>

                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      order.refund_status === 'approved'
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : 'bg-slate-700 text-slate-300'
                    }`}
                  >
                    {order.refund_status || 'none'}
                  </span>

                </td>

                <td className='px-4 py-3'>

                  <div className='flex gap-2 flex-wrap'>

                    <Link
                      to={`/admin/orders/${order.id}`}
                      className='px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold'
                    >
                      View
                    </Link>

                    <button
                      onClick={() => cancel(order.id)}
                      className='px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold'
                    >
                      Cancel
                    </button>

                    <button
                      onClick={() => refund(order.id)}
                      className='px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold'
                    >
                      Refund
                    </button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </AdminLayout>
  );
};

export default Orders;