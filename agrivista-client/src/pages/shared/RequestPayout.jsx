import { useEffect, useState } from 'react';
import {
  requestPayout,
  getMyPayouts,
} from '@/services/payoutService';

const RequestPayout = () => {
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [payouts, setPayouts] = useState([]);

  useEffect(() => {
    loadPayouts();
  }, []);

  const loadPayouts = async () => {
    const data = await getMyPayouts();
    setPayouts(data || []);
  };

  const submit = async (e) => {
    e.preventDefault();

    await requestPayout(amount, note);

    alert('Payout request submitted');

    setAmount('');
    setNote('');

    loadPayouts();
  };

  const getStatusBadgeClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'approved':
      case 'completed':
        return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'rejected':
      case 'failed':
        return 'bg-rose-100 text-rose-700 border-rose-200';
      default:
        return 'bg-amber-100 text-amber-700 border-amber-200';
    }
  };

  return (
    <div className='w-full max-w-4xl mx-auto p-4 sm:p-8 space-y-8'>
      
      {/* Header Title */}
      <div>
        <h1 className='text-3xl font-bold text-slate-900 tracking-tight'>
          Request Payout
        </h1>
        <p className='text-sm text-slate-500 mt-1'>
          Manage your earnings withdrawal requests and view payout history.
        </p>
      </div>

      {/* Form Card */}
      <div className='bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6'>
        <form onSubmit={submit} className='space-y-5'>

          {/* Amount Input */}
          <div className='space-y-2'>
            <label className='text-xs font-bold uppercase tracking-wider text-slate-600'>
              Amount
            </label>
            <div className='relative'>
              <span className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold'>
                ₹
              </span>
              <input
                type='number'
                placeholder='0.00'
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className='w-full rounded-2xl bg-slate-50/50 border border-slate-200/80 pl-8 pr-4 py-3.5 text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 transition-all'
              />
            </div>
          </div>

          {/* Note Textarea */}
          <div className='space-y-2'>
            <label className='text-xs font-bold uppercase tracking-wider text-slate-600'>
              Request Note <span className='text-slate-400 font-normal'>(optional)</span>
            </label>
            <textarea
              placeholder='Add any additional details or notes...'
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className='w-full rounded-2xl bg-slate-50/50 border border-slate-200/80 px-4 py-3.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 transition-all resize-none'
              rows={3}
            />
          </div>

          {/* Submit Button */}
          <div className='pt-2'>
            <button
              type='submit'
              className='w-full rounded-2xl bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 active:scale-[0.99] py-4 font-bold text-sm text-white transition-all shadow-md shadow-emerald-600/20 cursor-pointer'
            >
              Submit Payout Request
            </button>
          </div>

        </form>
      </div>

      {/* History Card */}
      <div className='bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6'>
        <div className='flex items-center justify-between'>
          <h2 className='text-xl font-bold text-slate-900 tracking-tight'>
            My Payout History
          </h2>
          <span className='text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-600'>
            Total: {payouts.length}
          </span>
        </div>

        {/* Table Container */}
        <div className='overflow-x-auto rounded-2xl border border-slate-100'>
          <table className='w-full text-left text-sm text-slate-600'>
            <thead className='bg-slate-50/80 text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100'>
              <tr>
                <th className='px-5 py-4'>ID</th>
                <th className='px-5 py-4'>Bank</th>
                <th className='px-5 py-4'>Amount</th>
                <th className='px-5 py-4'>Status</th>
                <th className='px-5 py-4 text-right'>Date</th>
              </tr>
            </thead>

            <tbody className='divide-y divide-slate-100 bg-white'>
              {payouts.length > 0 ? (
                payouts.map((payout) => (
                  <tr key={payout.id} className='hover:bg-slate-50/50 transition-colors'>
                    <td className='px-5 py-4 font-mono font-medium text-slate-400'>
                      #{payout.id}
                    </td>
                    <td className='px-5 py-4 font-medium text-slate-800'>
                      {payout.bank_name || 'N/A'}
                    </td>
                    <td className='px-5 py-4 font-bold text-slate-900'>
                      ₹{Number(payout.amount).toLocaleString()}
                    </td>
                    <td className='px-5 py-4'>
                      <span
                        className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold border capitalize ${getStatusBadgeClass(
                          payout.payout_status
                        )}`}
                      >
                        {payout.payout_status}
                      </span>
                    </td>
                    <td className='px-5 py-4 text-right text-slate-500 text-xs font-medium'>
                      {new Date(payout.created_at).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan='5' className='px-5 py-8 text-center text-slate-400 text-sm'>
                    No payout history found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default RequestPayout;