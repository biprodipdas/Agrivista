import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import AdminLayout from '@/components/admin/AdminLayout';
import { getOrderById, updateTracking } from '@/services/adminOrderService';

const OrderDetails = () => {
  const { id } = useParams();

  const [order, setOrder] = useState(null);

  const [courier, setCourier] = useState('');
  const [tracking, setTracking] = useState('');

  useEffect(() => {
    loadOrder();
  }, []);

  const loadOrder = async () => {
    const data = await getOrderById(id);
    setOrder(data);
    setCourier(data.courier_name || '');
    setTracking(data.tracking_number || '');
  };

  const saveTracking = async () => {
    await updateTracking(id, courier, tracking);
    alert('Tracking updated');
    loadOrder();
  };

  if (!order) {
    return (
      <AdminLayout>
        <div className='flex items-center justify-center min-h-[400px] text-slate-400 font-medium'>
          <div className='flex items-center gap-3'>
            <div className='w-5 h-5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin'></div>
            <span>Loading order details...</span>
          </div>
        </div>
      </AdminLayout>
    );
  }

  const getStatusBadge = (st) => {
    switch (st?.toLowerCase()) {
      case 'delivered':
      case 'completed':
      case 'paid':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'processing':
      case 'pending':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'cancelled':
      case 'failed':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  return (
    <AdminLayout>
      <div className='max-w-6xl mx-auto space-y-6'>
        
        {/* Page Title */}
        <div>
          <h1 className='text-2xl font-bold text-slate-100 tracking-tight'>Order Overview</h1>
          <p className='text-xs text-slate-400 mt-1'>View details, track shipment, and download invoices.</p>
        </div>

        <div className='grid lg:grid-cols-3 gap-6 items-start'>

          {/* Left Main Details Section */}
          <div className='lg:col-span-2 bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 rounded-2xl p-6 text-white shadow-xl space-y-6'>

            {/* Product Header */}
            <div className='flex items-center gap-4 pb-6 border-b border-slate-800/80'>
              {order.product_image ? (
                <img
                  src={order.product_image}
                  alt={order.product_name}
                  className='w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl border border-slate-800 bg-slate-950 shrink-0 shadow-inner'
                />
              ) : (
                <div className='w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0 text-slate-600 text-xs font-mono'>
                  No Image
                </div>
              )}

              <div className='space-y-1'>
                <h1 className='text-xl sm:text-2xl font-bold tracking-tight text-slate-100'>
                  {order.product_name}
                </h1>
                <p className='text-xs font-mono text-slate-400'>
                  Order ID: #{order.id}
                </p>
              </div>
            </div>

            {/* Customer & Farmer Details Cards */}
            <div className='grid md:grid-cols-2 gap-4 text-sm'>

              {/* Customer Box */}
              <div className='p-4 rounded-xl bg-slate-800/30 border border-slate-800/60 space-y-2'>
                <h2 className='text-xs font-semibold uppercase tracking-wider text-slate-400 border-b border-slate-800/60 pb-1.5'>
                  Customer Information
                </h2>
                <div className='space-y-1'>
                  <p className='font-semibold text-slate-100'>{order.consumer_name}</p>
                  <p className='text-slate-400 text-xs truncate'>{order.consumer_email}</p>
                  <p className='text-slate-400 text-xs'>{order.consumer_phone || 'N/A'}</p>
                </div>
              </div>

              {/* Farmer Box */}
              <div className='p-4 rounded-xl bg-slate-800/30 border border-slate-800/60 space-y-2'>
                <h2 className='text-xs font-semibold uppercase tracking-wider text-slate-400 border-b border-slate-800/60 pb-1.5'>
                  Farmer Information
                </h2>
                <div className='space-y-1'>
                  <p className='font-semibold text-slate-100'>{order.farmer_name}</p>
                  <p className='text-slate-400 text-xs truncate'>{order.farmer_email}</p>
                </div>
              </div>

            </div>

            {/* Order Financials & Status List */}
            <div className='bg-slate-950/40 rounded-xl p-4 border border-slate-800/60 space-y-3 text-sm'>

              <div className='flex justify-between items-center py-1 border-b border-slate-800/40'>
                <span className='text-slate-400'>Quantity</span>
                <span className='font-medium text-slate-200'>{order.quantity}</span>
              </div>

              <div className='flex justify-between items-center py-1 border-b border-slate-800/40'>
                <span className='text-slate-400'>Total Price</span>
                <span className='font-bold text-emerald-400 text-base'>
                  ₹{Number(order.total_price).toLocaleString()}
                </span>
              </div>

              <div className='flex justify-between items-center py-1 border-b border-slate-800/40'>
                <span className='text-slate-400'>Payment Status</span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border capitalize ${getStatusBadge(order.payment_status)}`}>
                  {order.payment_status}
                </span>
              </div>

              <div className='flex justify-between items-center pt-1'>
                <span className='text-slate-400'>Order Status</span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border capitalize ${getStatusBadge(order.order_status)}`}>
                  {order.order_status}
                </span>
              </div>

            </div>

          </div>

          {/* Right Sidebar: Tracking & Actions */}
          <div className='bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 rounded-2xl p-6 text-white shadow-xl h-fit space-y-4'>

            <h2 className='text-lg font-bold text-slate-100 pb-2 border-b border-slate-800/80'>
              Shipment Tracking
            </h2>

            <div className='space-y-3'>

              <div className='space-y-1'>
                <label className='text-xs font-medium text-slate-400'>Courier Partner</label>
                <input
                  type='text'
                  placeholder='Courier Name'
                  value={courier}
                  onChange={(e) => setCourier(e.target.value)}
                  className='w-full rounded-xl bg-slate-950/80 border border-slate-800 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 transition-colors'
                />
              </div>

              <div className='space-y-1'>
                <label className='text-xs font-medium text-slate-400'>Tracking Number</label>
                <input
                  type='text'
                  placeholder='Tracking Number'
                  value={tracking}
                  onChange={(e) => setTracking(e.target.value)}
                  className='w-full rounded-xl bg-slate-950/80 border border-slate-800 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 transition-colors'
                />
              </div>

              <div className='pt-2 space-y-2'>
                <button
                  onClick={saveTracking}
                  className='w-full rounded-xl bg-blue-600 hover:bg-blue-500 active:bg-blue-700 px-4 py-2.5 font-semibold text-sm text-white transition-colors shadow-lg shadow-blue-600/20'
                >
                  Save Tracking
                </button>

                <button
                  onClick={() => window.print()}
                  className='w-full rounded-xl bg-slate-800 hover:bg-slate-700 active:bg-slate-900 border border-slate-700 px-4 py-2.5 font-semibold text-sm text-slate-200 transition-colors'
                >
                  Download Invoice
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </AdminLayout>
  );
};

export default OrderDetails;