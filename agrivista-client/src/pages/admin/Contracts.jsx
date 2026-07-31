import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '@/components/admin/AdminLayout';
import {
  getContracts,
  updateContractStatus,
  markContractDispute,
} from '@/services/adminContractService';

const Contracts = () => {

  const [contracts, setContracts] = useState([]);
  const [status, setStatus] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    loadContracts();
  }, [status, startDate, endDate]);

  const loadContracts = async () => {

    try {

      const data = await getContracts(
        status,
        startDate,
        endDate
      );

      setContracts(data);

    } catch (error) {

      console.log(error);

    }
  };

  const cancelContract = async (id) => {

    if (!window.confirm('Force cancel this contract?')) return;

    await updateContractStatus(id, 'cancelled');

    loadContracts();
  };

  const toggleDispute = async (contract) => {

    await markContractDispute(
      contract.id,
      !contract.dispute_status
    );

    loadContracts();
  };

  return (
    <AdminLayout>

      <div className='flex flex-col lg:flex-row gap-4 mb-6'>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className='rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white'
        >

          <option value=''>All Status</option>
          <option value='pending'>Pending</option>
          <option value='accepted'>Accepted</option>
          <option value='completed'>Completed</option>
          <option value='cancelled'>Cancelled</option>

        </select>

        <input
          type='date'
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className='rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white'
        />

        <input
          type='date'
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          className='rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white'
        />

      </div>

      <div className='overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/40'>

        <table className='min-w-full text-sm text-slate-200'>

          <thead className='bg-slate-800/70 text-slate-300'>

            <tr>

              <th className='px-4 py-3 text-left'>ID</th>
              <th className='px-4 py-3 text-left'>Product</th>
              <th className='px-4 py-3 text-left'>Farmer</th>
              <th className='px-4 py-3 text-left'>Buyer</th>
              <th className='px-4 py-3 text-left'>Quantity</th>
              <th className='px-4 py-3 text-left'>Price</th>
              <th className='px-4 py-3 text-left'>Status</th>
              <th className='px-4 py-3 text-left'>Dispute</th>
              <th className='px-4 py-3 text-left'>Actions</th>

            </tr>

          </thead>

          <tbody>

            {contracts.map((contract) => (

              <tr key={contract.id} className='border-t border-slate-800'>

                <td className='px-4 py-3'>#{contract.id}</td>

                <td className='px-4 py-3 font-semibold'>
                  {contract.product_name}
                </td>

                <td className='px-4 py-3'>

                  <p>{contract.farmer_name}</p>

                  <p className='text-xs text-slate-400'>
                    {contract.farmer_email}
                  </p>

                </td>

                <td className='px-4 py-3'>

                  <p>{contract.buyer_name}</p>

                  <p className='text-xs text-slate-400'>
                    {contract.buyer_email}
                  </p>

                </td>

                <td className='px-4 py-3'>
                  {contract.quantity}
                </td>

                <td className='px-4 py-3'>
                  ₹{contract.agreed_price}
                </td>

                <td className='px-4 py-3'>

                  <span className='px-2 py-1 rounded-full text-xs bg-slate-700'>
                    {contract.status}
                  </span>

                </td>

                <td className='px-4 py-3'>

                  {contract.dispute_status ? (
                    <span className='px-2 py-1 rounded-full text-xs bg-rose-500/20 text-rose-400'>
                      Dispute
                    </span>
                  ) : (
                    <span className='px-2 py-1 rounded-full text-xs bg-emerald-500/20 text-emerald-400'>
                      Normal
                    </span>
                  )}

                </td>

                <td className='px-4 py-3'>

                  <div className='flex gap-2 flex-wrap'>

                    <Link
                      to={`/admin/contracts/${contract.id}`}
                      className='px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold'
                    >
                      View
                    </Link>

                    <button
                      onClick={() => cancelContract(contract.id)}
                      className='px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold'
                    >
                      Cancel
                    </button>

                    <button
                      onClick={() => toggleDispute(contract)}
                      className='px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold'
                    >
                      {contract.dispute_status
                        ? 'Remove Dispute'
                        : 'Mark Dispute'}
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

export default Contracts;