import { useEffect, useMemo, useState } from 'react';

import AdminLayout from '@/components/admin/AdminLayout';

import { getTransactions } from '@/services/adminPaymentService';

const Payments = () => {

  const [transactions, setTransactions] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {

    const data = await getTransactions();

    setTransactions(data);
  };

  const filteredTransactions = useMemo(() => {

    return transactions.filter((tx) => {

      const text = search.toLowerCase();

      const matchesSearch =
        tx.payment_type?.toLowerCase().includes(text) ||
        tx.buyer_name?.toLowerCase().includes(text) ||
        tx.farmer_name?.toLowerCase().includes(text) ||
        tx.consumer_name?.toLowerCase().includes(text) ||
        String(tx.id).includes(text);

      const matchesStatus =
        !status || tx.payment_status === status;

      return matchesSearch && matchesStatus;
    });

  }, [transactions, search, status]);

  return (
    <AdminLayout>

      <div className='space-y-6'>

        <div className='flex items-center justify-between flex-wrap gap-4'>

          <div>
            <h1 className='text-2xl font-bold text-white'>
              Payment Ledger
            </h1>
            <p className='text-sm text-slate-400'>
              Monitor all platform transactions
            </p>
          </div>

          <button
            className='rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 px-4 py-2 text-sm font-semibold text-white'
            onClick={() => alert('Export feature coming next')}
          >
            Export Report
          </button>

        </div>

        <div className='grid md:grid-cols-3 gap-4'>

          <input
            type='text'
            placeholder='Search by user, type or ID'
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
            <option value='success'>Success</option>
            <option value='pending'>Pending</option>
            <option value='failed'>Failed</option>
            <option value='refunded'>Refunded</option>
          </select>

          <div className='rounded-xl bg-slate-900 border border-slate-800 px-4 py-3 text-sm text-slate-300 flex items-center justify-between'>
            <span>Total Transactions</span>
            <span className='font-bold text-white'>
              {filteredTransactions.length}
            </span>
          </div>

        </div>

        <div className='overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/40'>

          <table className='min-w-full text-sm text-slate-200'>

            <thead className='bg-slate-800/70 text-slate-300'>

              <tr>

                <th className='px-4 py-3 text-left'>Txn ID</th>
                <th className='px-4 py-3 text-left'>Type</th>
                <th className='px-4 py-3 text-left'>Buyer</th>
                <th className='px-4 py-3 text-left'>Farmer</th>
                <th className='px-4 py-3 text-left'>Consumer</th>
                <th className='px-4 py-3 text-left'>Amount</th>
                <th className='px-4 py-3 text-left'>Method</th>
                <th className='px-4 py-3 text-left'>Status</th>
                <th className='px-4 py-3 text-left'>Date</th>

              </tr>

            </thead>

            <tbody>

              {filteredTransactions.map((tx) => (

                <tr key={tx.id} className='border-t border-slate-800'>

                  <td className='px-4 py-3 font-medium'>
                    #{tx.id}
                  </td>

                  <td className='px-4 py-3 capitalize'>
                    {tx.payment_type}
                  </td>

                  <td className='px-4 py-3'>
                    {tx.buyer_name || '-'}
                  </td>

                  <td className='px-4 py-3'>
                    {tx.farmer_name || '-'}
                  </td>

                  <td className='px-4 py-3'>
                    {tx.consumer_name || '-'}
                  </td>

                  <td className='px-4 py-3 font-semibold text-white'>
                    ₹{Number(tx.amount).toLocaleString()}
                  </td>

                  <td className='px-4 py-3 capitalize'>
                    {tx.payment_method || '-'}
                  </td>

                  <td className='px-4 py-3'>

                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        tx.payment_status === 'success'
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : tx.payment_status === 'pending'
                          ? 'bg-yellow-500/20 text-yellow-400'
                          : tx.payment_status === 'refunded'
                          ? 'bg-blue-500/20 text-blue-400'
                          : 'bg-red-500/20 text-red-400'
                      }`}
                    >
                      {tx.payment_status}
                    </span>

                  </td>

                  <td className='px-4 py-3 text-slate-400 whitespace-nowrap'>
                    {tx.transaction_date
                      ? new Date(tx.transaction_date).toLocaleString()
                      : '-'}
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

export default Payments;