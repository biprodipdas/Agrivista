import { useEffect, useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import {
  getResaleListings,
  changeResaleListingStatus,
  updateResaleListing,
  deleteResaleListing,
} from '@/services/adminResaleListingService';

const AdminResaleListings = () => {
  const [listings, setListings] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    price: '',
    quantity: '',
  });

  useEffect(() => {
    loadListings();
  }, [search, status]);

  const loadListings = async () => {
    try {
      const data = await getResaleListings(search, status);
      setListings(data);
    } catch (error) {
      console.log(error);
    }
  };

  const updateStatus = async (id, newStatus) => {
    await changeResaleListingStatus(id, newStatus);
    loadListings();
  };

  const startEdit = (listing) => {
    setEditingId(listing.id);
    setForm({
      price: listing.price,
      quantity: listing.quantity,
    });
  };

  const saveEdit = async (id) => {
    await updateResaleListing(id, form);
    setEditingId(null);
    loadListings();
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this resale listing?')) return;
    await deleteResaleListing(id);
    loadListings();
  };

  const getStatusBadgeClass = (st) => {
    switch (st?.toLowerCase()) {
      case 'active':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'pending':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'rejected':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      case 'suspended':
        return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  return (
    <AdminLayout>
      <div className='space-y-6'>
        
        {/* Search & Status Filter */}
        <div className='flex flex-col md:flex-row gap-4 mb-6'>
          <input
            type='text'
            placeholder='Search resale products'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className='flex-1 rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500 transition-colors'
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className='rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:border-emerald-500 cursor-pointer transition-colors'
          >
            <option value=''>All Status</option>
            <option value='active'>Active</option>
            <option value='pending'>Pending</option>
            <option value='rejected'>Rejected</option>
            <option value='suspended'>Suspended</option>
          </select>
        </div>

        {/* Scrollbar সমৃদ্ধ Table Container */}
        <div className='w-full overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/40 shadow-xl scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-slate-900'>
          <table className='w-full min-w-[1200px] text-sm text-slate-200'>

            <thead className='bg-slate-800/70 text-slate-300 uppercase text-xs font-semibold tracking-wider border-b border-slate-800'>
              <tr>
                <th className='px-4 py-3.5 text-left whitespace-nowrap'>Product</th>
                <th className='px-4 py-3.5 text-left whitespace-nowrap'>Buyer</th>
                <th className='px-4 py-3.5 text-left whitespace-nowrap'>Price</th>
                <th className='px-4 py-3.5 text-left whitespace-nowrap'>Qty</th>
                <th className='px-4 py-3.5 text-left whitespace-nowrap'>Inventory</th>
                <th className='px-4 py-3.5 text-left whitespace-nowrap'>Warehouse</th>
                <th className='px-4 py-3.5 text-left whitespace-nowrap'>Orders</th>
                <th className='px-4 py-3.5 text-left whitespace-nowrap'>Status</th>
                <th className='px-4 py-3.5 text-left whitespace-nowrap'>Actions</th>
              </tr>
            </thead>

            <tbody className='divide-y divide-slate-800/80'>
              {listings.length === 0 ? (
                <tr>
                  <td colSpan="9" className="text-center py-8 text-slate-400">
                    No resale listings found.
                  </td>
                </tr>
              ) : (
                listings.map((listing) => (
                  <tr key={listing.id} className='hover:bg-slate-800/30 transition-colors'>

                    {/* Product */}
                    <td className='px-4 py-3 whitespace-nowrap'>
                      <div className='flex items-center gap-3'>
                        <img
                          src={listing.product_image}
                          alt={listing.product_name}
                          className='w-12 h-12 rounded-lg object-cover bg-slate-950 border border-slate-800 shrink-0'
                        />
                        <div>
                          <p className='font-semibold text-slate-100'>
                            {listing.product_name}
                          </p>
                          <p className='text-xs text-slate-400'>
                            ID #{listing.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Buyer */}
                    <td className='px-4 py-3 whitespace-nowrap'>
                      <p className='font-medium text-slate-100'>{listing.buyer_name}</p>
                      <p className='text-xs text-slate-400'>
                        {listing.buyer_email}
                      </p>
                    </td>

                    {/* Price */}
                    <td className='px-4 py-3 whitespace-nowrap font-semibold text-amber-400'>
                      {editingId === listing.id ? (
                        <input
                          type='number'
                          value={form.price}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              price: e.target.value,
                            })
                          }
                          className='w-24 rounded-lg bg-slate-800 border border-slate-700 px-2.5 py-1 text-white focus:outline-none focus:border-emerald-500'
                        />
                      ) : (
                        `₹${listing.price_per_unit}`
                      )}
                    </td>

                    {/* Qty */}
                    <td className='px-4 py-3 whitespace-nowrap'>
                      {editingId === listing.id ? (
                        <input
                          type='number'
                          value={form.quantity}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              quantity: e.target.value,
                            })
                          }
                          className='w-20 rounded-lg bg-slate-800 border border-slate-700 px-2.5 py-1 text-white focus:outline-none focus:border-emerald-500'
                        />
                      ) : (
                        listing.quantity
                      )}
                    </td>

                    {/* Inventory */}
                    <td className='px-4 py-3 whitespace-nowrap font-medium'>
                      {listing.available_quantity}
                    </td>

                    {/* Warehouse */}
                    <td className='px-4 py-3 whitespace-nowrap text-slate-300'>
                      {listing.storage_location || 'N/A'}
                    </td>

                    {/* Orders */}
                    <td className='px-4 py-3 whitespace-nowrap font-medium'>
                      {listing.order_count}
                    </td>

                    {/* Status */}
                    <td className='px-4 py-3 whitespace-nowrap'>
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border capitalize ${getStatusBadgeClass(listing.status)}`}>
                        {listing.status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className='px-4 py-3 whitespace-nowrap'>
                      <div className='flex gap-2 items-center'>

                        <button
                          onClick={() => updateStatus(listing.id, 'active')}
                          className='px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors shrink-0'
                        >
                          Approve
                        </button>

                        <button
                          onClick={() => updateStatus(listing.id, 'rejected')}
                          className='px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold transition-colors shrink-0'
                        >
                          Reject
                        </button>

                        <button
                          onClick={() => updateStatus(listing.id, 'suspended')}
                          className='px-3 py-1.5 rounded-lg bg-slate-600 hover:bg-slate-700 text-white text-xs font-semibold transition-colors shrink-0'
                        >
                          Suspend
                        </button>

                        {editingId === listing.id ? (
                          <button
                            onClick={() => saveEdit(listing.id)}
                            className='px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors shrink-0'
                          >
                            Save
                          </button>
                        ) : (
                          <button
                            onClick={() => startEdit(listing)}
                            className='px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors shrink-0'
                          >
                            Edit
                          </button>
                        )}

                        <button
                          onClick={() => remove(listing.id)}
                          className='px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold transition-colors shrink-0'
                        >
                          Delete
                        </button>

                      </div>
                    </td>

                  </tr>
                ))
              )}
            </tbody>

          </table>
        </div>

      </div>
    </AdminLayout>
  );
};

export default AdminResaleListings;