import { useEffect, useMemo, useState } from 'react';

import AdminLayout from '@/components/admin/AdminLayout';

import {
  getPayouts,
  approvePayout,
  rejectPayout,
} from '@/services/adminPaymentService';

const Payouts = () => {

  const [payouts, setPayouts] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    loadPayouts();
  }, []);

  const loadPayouts = async () => {

    const data = await getPayouts();

    setPayouts(data);
  };

  const approve = async (id) => {

    if (!window.confirm('Approve this payout request?')) return;

    await approvePayout(id);

    loadPayouts();
  };

  const reject = async (id) => {

    const reason = prompt('Enter rejection reason');

    if (reason === null) return;

    await rejectPayout(id, reason);

    loadPayouts();
  };

  const filteredPayouts = useMemo(() => {

    return payouts.filter((payout) => {

      const text = search.toLowerCase();

      const matchesSearch =
        payout.user_name?.toLowerCase().includes(text) ||
        payout.user_email?.toLowerCase().includes(text) ||
        payout.bank_name?.toLowerCase().includes(text) ||
        String(payout.id).includes(text);

      const matchesStatus =
        !status || payout.payout_status === status;

      return matchesSearch && matchesStatus;
    });

  }, [payouts, search, status]);

  return (
    <AdminLayout>

      <div className='space-y-6'>

        <div className='flex items-center justify-between flex-wrap gap-4'>

          <div>
            <h1 className='text-2xl font-bold text-white'>
              Payout Requests
            </h1>
            <p className='text-sm text-slate-400'>
              Approve or reject settlement requests
            </p>
          </div>

        </div>

        <div className='grid md:grid-cols-3 gap-4'>

          <input
            type='text'
            placeholder='Search by user, bank or ID'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className='rounded-xl bg-slate-900 border border-slate-800 px-4 py-3 text-white placeholder-slate-500'
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className='rounded-xl bg-slate-900 border border-slate-800 px-4 py-3 text-white'
          >

            <option value=''>All Status</option>
            <option value='pending'>Pending</option>
            <option value='approved'>Approved</option>
            <option value='rejected'>Rejected</option>

          </select>

          <div className='rounded-xl bg-slate-900 border border-slate-800 px-4 py-3 text-sm text-slate-300 flex items-center justify-between'>
            <span>Total Requests</span>
            <span className='font-bold text-white'>
              {filteredPayouts.length}
            </span>
          </div>

        </div>

        <div className='overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/40'>

          <table className='min-w-full text-sm text-slate-200'>

            <thead className='bg-slate-800/70 text-slate-300'>

              <tr>

                <th className='px-4 py-3 text-left'>ID</th>
                <th className='px-4 py-3 text-left'>User</th>
                <th className='px-4 py-3 text-left'>Role</th>
                <th className='px-4 py-3 text-left'>Bank</th>
                <th className='px-4 py-3 text-left'>Account</th>
                <th className='px-4 py-3 text-left'>Amount</th>
                <th className='px-4 py-3 text-left'>Status</th>
                <th className='px-4 py-3 text-left'>Requested</th>
                <th className='px-4 py-3 text-left'>Actions</th>

              </tr>

            </thead>

            <tbody>

              {filteredPayouts.map((payout) => (

                <tr key={payout.id} className='border-t border-slate-800'>

                  <td className='px-4 py-3 font-medium'>
                    #{payout.id}
                  </td>

                  <td className='px-4 py-3'>

                    <div className='font-semibold text-white'>
                      {payout.user_name}
                    </div>

                    <div className='text-xs text-slate-400'>
                      {payout.user_email}
                    </div>

                  </td>

                  <td className='px-4 py-3 capitalize'>
                    {payout.user_role}
                  </td>

                  <td className='px-4 py-3'>
                    {payout.bank_name}
                  </td>

                  <td className='px-4 py-3 font-mono'>
                    ****{payout.account_number?.slice(-4)}
                  </td>

                  <td className='px-4 py-3 font-semibold text-white'>
                    ₹{Number(payout.amount).toLocaleString()}
                  </td>

                  <td className='px-4 py-3'>

                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        payout.payout_status === 'approved'
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : payout.payout_status === 'rejected'
                          ? 'bg-red-500/20 text-red-400'
                          : 'bg-yellow-500/20 text-yellow-400'
                      }`}
                    >
                      {payout.payout_status}
                    </span>

                  </td>

                  <td className='px-4 py-3 text-slate-400 whitespace-nowrap'>
                    {new Date(payout.created_at).toLocaleDateString()}
                  </td>

                  <td className='px-4 py-3'>

                    {payout.payout_status === 'pending' ? (

                      <div className='flex gap-2'>

                        <button
                          onClick={() => approve(payout.id)}
                          className='rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-1 text-xs font-semibold text-white'
                        >
                          Approve
                        </button>

                        <button
                          onClick={() => reject(payout.id)}
                          className='rounded-lg bg-red-600 hover:bg-red-500 px-3 py-1 text-xs font-semibold text-white'
                        >
                          Reject
                        </button>

                      </div>

                    ) : (

                      <span className='text-xs text-slate-500'>
                        No actions
                      </span>

                    )}

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </AdminLayout>
  );
};

export default Payouts;