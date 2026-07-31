import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import AdminLayout from '@/components/admin/AdminLayout';
import { getContractById } from '@/services/adminContractService';

const ContractDetails = () => {
  const { id } = useParams();

  const [contract, setContract] = useState(null);
  const [negotiations, setNegotiations] = useState([]);

  useEffect(() => {
    loadContract();
  }, []);

  const loadContract = async () => {
    try {
      const data = await getContractById(id);
      setContract(data.contract);
      setNegotiations(data.negotiations);
    } catch (error) {
      console.log(error);
    }
  };

  if (!contract) {
    return (
      <AdminLayout>
        <div className='flex items-center justify-center min-h-[400px] text-slate-400 font-medium'>
          <div className='flex items-center gap-3'>
            <div className='w-5 h-5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin'></div>
            <span>Loading contract details...</span>
          </div>
        </div>
      </AdminLayout>
    );
  }

  const getStatusBadge = (st) => {
    switch (st?.toLowerCase()) {
      case 'active':
      case 'completed':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'pending':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'cancelled':
      case 'rejected':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  return (
    <AdminLayout>
      <div className='max-w-5xl space-y-6 mx-auto'>
        
        {/* Header Information Card */}
        <div className='bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 rounded-2xl p-6 shadow-xl text-slate-100'>
          
          <div className='flex flex-col sm:flex-row items-start sm:items-center gap-5 pb-6 mb-6 border-b border-slate-800/80'>
            {contract.product_image ? (
              <img
                src={contract.product_image}
                alt={contract.product_name}
                className='w-20 h-20 sm:w-24 sm:h-24 rounded-xl object-cover bg-slate-950 border border-slate-800 shrink-0 shadow-inner'
              />
            ) : (
              <div className='w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0 text-slate-600 font-mono text-xs'>
                No Image
              </div>
            )}

            <div className='space-y-1'>
              <div className='flex items-center gap-3 flex-wrap'>
                <h1 className='text-2xl font-bold tracking-tight text-white'>
                  Contract #{contract.id}
                </h1>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border capitalize ${getStatusBadge(contract.status)}`}>
                  {contract.status}
                </span>
              </div>
              <p className='text-slate-400 font-medium text-base'>
                {contract.product_name}
              </p>
            </div>
          </div>

          {/* Key Details Grid */}
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-sm'>
            
            <div className='p-3.5 rounded-xl bg-slate-800/30 border border-slate-800/50 space-y-1'>
              <p className='text-xs font-semibold text-slate-400 uppercase tracking-wider'>Farmer</p>
              <p className='font-semibold text-slate-100'>{contract.farmer_name}</p>
              <p className='text-slate-400 text-xs truncate'>{contract.farmer_email}</p>
            </div>

            <div className='p-3.5 rounded-xl bg-slate-800/30 border border-slate-800/50 space-y-1'>
              <p className='text-xs font-semibold text-slate-400 uppercase tracking-wider'>Buyer</p>
              <p className='font-semibold text-slate-100'>{contract.buyer_name}</p>
              <p className='text-slate-400 text-xs truncate'>{contract.buyer_email}</p>
            </div>

            <div className='p-3.5 rounded-xl bg-slate-800/30 border border-slate-800/50 space-y-1'>
              <p className='text-xs font-semibold text-slate-400 uppercase tracking-wider'>Quantity</p>
              <p className='font-semibold text-slate-100 text-base'>{contract.quantity}</p>
            </div>

            <div className='p-3.5 rounded-xl bg-slate-800/30 border border-slate-800/50 space-y-1'>
              <p className='text-xs font-semibold text-slate-400 uppercase tracking-wider'>Agreed Price</p>
              <p className='font-bold text-emerald-400 text-base'>₹{contract.agreed_price}</p>
            </div>

            <div className='p-3.5 rounded-xl bg-slate-800/30 border border-slate-800/50 space-y-1'>
              <p className='text-xs font-semibold text-slate-400 uppercase tracking-wider'>Token Amount</p>
              <p className='font-bold text-amber-400 text-base'>₹{contract.token_amount}</p>
            </div>

            <div className='p-3.5 rounded-xl bg-slate-800/30 border border-slate-800/50 space-y-1'>
              <p className='text-xs font-semibold text-slate-400 uppercase tracking-wider'>Dispute Status</p>
              <p className={`font-semibold ${contract.dispute_status ? 'text-rose-400' : 'text-slate-300'}`}>
                {contract.dispute_status ? '⚠️ Yes (In Dispute)' : 'No'}
              </p>
            </div>

            <div className='p-3.5 rounded-xl bg-slate-800/30 border border-slate-800/50 space-y-1 sm:col-span-2 lg:col-span-3'>
              <p className='text-xs font-semibold text-slate-400 uppercase tracking-wider'>Created At</p>
              <p className='font-medium text-slate-300'>
                {new Date(contract.created_at).toLocaleString()}
              </p>
            </div>

          </div>

        </div>

        {/* Negotiation History Card */}
        <div className='bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 rounded-2xl p-6 shadow-xl text-slate-100'>
          
          <h2 className='text-lg font-bold mb-4 tracking-tight flex items-center justify-between'>
            <span>Negotiation History</span>
            <span className='text-xs font-normal text-slate-400 bg-slate-800 px-2.5 py-1 rounded-full'>
              {negotiations.length} {negotiations.length === 1 ? 'Message' : 'Messages'}
            </span>
          </h2>

          {negotiations.length === 0 ? (
            <div className='text-center py-8 text-slate-400 text-sm bg-slate-800/20 rounded-xl border border-slate-800/40'>
              No negotiations found.
            </div>
          ) : (
            <div className='space-y-3.5'>
              {negotiations.map((n) => (
                <div
                  key={n.id}
                  className='border border-slate-800/80 bg-slate-950/40 rounded-xl p-4 transition-colors hover:border-slate-700'
                >
                  <div className='flex justify-between items-center mb-2 pb-2 border-b border-slate-800/50'>
                    <p className='font-semibold text-sm text-slate-200'>
                      {n.sender_name}
                    </p>
                    <p className='text-[11px] font-mono text-slate-400'>
                      {new Date(n.created_at).toLocaleString()}
                    </p>
                  </div>

                  <p className='text-sm text-slate-300 leading-relaxed whitespace-pre-wrap'>
                    {n.message}
                  </p>
                </div>
              ))}
            </div>
          )}

        </div>

      </div>
    </AdminLayout>
  );
};

export default ContractDetails;