import { useEffect, useState } from 'react';

import {
  createPaymentAccount,
  getMyPaymentAccount,
} from '@/services/paymentAccountService';

const PaymentAccount = () => {
  const [form, setForm] = useState({
    account_holder_name: '',
    bank_name: '',
    account_number: '',
    ifsc_code: '',
    branch_name: '',
  });

  const [existingAccount, setExistingAccount] = useState(null);

  useEffect(() => {
    const loadAccount = async () => {
      try {
        const data = await getMyPaymentAccount();
        if (data) {
          setExistingAccount(data);
        }
      } catch (error) {
        console.log(error);
      }
    };

    loadAccount();
  }, []);

  const submit = async (e) => {
    e.preventDefault();

    await createPaymentAccount(form);

    alert('Bank account submitted for verification');

    const data = await getMyPaymentAccount();

    if (data) {
      setExistingAccount(data);
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'verified':
        return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'rejected':
        return 'bg-rose-100 text-rose-700 border-rose-200';
      default:
        return 'bg-amber-100 text-amber-700 border-amber-200';
    }
  };

  return (
    <div className='flex min-h-screen bg-slate-50/50'>
      {/* Sidebar Section */}
       

      {/* Main Content Area */}
      <main className='flex-1 p-6 sm:p-10 overflow-y-auto'>
        <div className='max-w-4xl mx-auto space-y-6'>
          
          {/* Header Title */}
          <div>
            <h1 className='text-3xl font-bold text-slate-900 tracking-tight'>
              Bank Account Setup
            </h1>
            <p className='text-sm text-slate-500 mt-1'>
              Enter your bank details accurately for payout and verification purposes.
            </p>
          </div>

          {/* Form Card */}
          <div className='bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6'>

            {/* Existing Account Section */}
            {existingAccount && (
              <div className='rounded-2xl border border-slate-200 bg-slate-50/50 p-5 space-y-3'>
                <div className='flex items-center justify-between'>
                  <span className='text-xs font-bold uppercase tracking-wider text-slate-500'>
                    Existing Account
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold border capitalize ${getStatusBadgeClass(
                      existingAccount.verification_status
                    )}`}
                  >
                    {existingAccount.verification_status}
                  </span>
                </div>

                <div>
                  <p className='text-lg font-bold text-slate-800'>
                    {existingAccount.bank_name}
                  </p>
                  <p className='text-sm text-slate-500 font-mono tracking-widest mt-0.5'>
                    •••• •••• {existingAccount.account_number.slice(-4)}
                  </p>
                </div>
              </div>
            )}

            {/* Form Fields */}
            <form onSubmit={submit} className='space-y-5'>

              {/* Account Holder Name */}
              <div className='space-y-2'>
                <label className='text-xs font-bold uppercase tracking-wider text-slate-600'>
                  Account Holder Name
                </label>
                <input
                  type='text'
                  placeholder='Enter account holder name'
                  value={form.account_holder_name}
                  className='w-full rounded-2xl bg-slate-50/50 border border-slate-200/80 px-4 py-3.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 transition-all'
                  onChange={(e) =>
                    setForm({
                      ...form,
                      account_holder_name: e.target.value,
                    })
                  }
                />
              </div>

              {/* Bank Name */}
              <div className='space-y-2'>
                <label className='text-xs font-bold uppercase tracking-wider text-slate-600'>
                  Bank Name
                </label>
                <input
                  type='text'
                  placeholder='e.g. State Bank of India'
                  value={form.bank_name}
                  className='w-full rounded-2xl bg-slate-50/50 border border-slate-200/80 px-4 py-3.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 transition-all'
                  onChange={(e) =>
                    setForm({
                      ...form,
                      bank_name: e.target.value,
                    })
                  }
                />
              </div>

              {/* Account Number */}
              <div className='space-y-2'>
                <label className='text-xs font-bold uppercase tracking-wider text-slate-600'>
                  Account Number
                </label>
                <input
                  type='text'
                  placeholder='Enter account number'
                  value={form.account_number}
                  className='w-full rounded-2xl bg-slate-50/50 border border-slate-200/80 px-4 py-3.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 transition-all font-mono'
                  onChange={(e) =>
                    setForm({
                      ...form,
                      account_number: e.target.value,
                    })
                  }
                />
              </div>

              {/* Grid for IFSC & Branch */}
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-5'>

                {/* IFSC Code */}
                <div className='space-y-2'>
                  <label className='text-xs font-bold uppercase tracking-wider text-slate-600'>
                    IFSC Code
                  </label>
                  <input
                    type='text'
                    placeholder='e.g. SBIN0001234'
                    value={form.ifsc_code}
                    className='w-full rounded-2xl bg-slate-50/50 border border-slate-200/80 px-4 py-3.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 transition-all uppercase font-mono'
                    onChange={(e) =>
                      setForm({
                        ...form,
                        ifsc_code: e.target.value.toUpperCase(),
                      })
                    }
                  />
                </div>

                {/* Branch Name */}
                <div className='space-y-2'>
                  <label className='text-xs font-bold uppercase tracking-wider text-slate-600'>
                    Branch Name
                  </label>
                  <input
                    type='text'
                    placeholder='Branch location'
                    value={form.branch_name}
                    className='w-full rounded-2xl bg-slate-50/50 border border-slate-200/80 px-4 py-3.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 transition-all'
                    onChange={(e) =>
                      setForm({
                        ...form,
                        branch_name: e.target.value,
                      })
                    }
                  />
                </div>

              </div>

              {/* Submit Button */}
              <div className='pt-4'>
                <button
                  type='submit'
                  className='w-full rounded-2xl bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 active:scale-[0.99] py-4 font-bold text-sm text-white transition-all shadow-md shadow-emerald-600/20 cursor-pointer'
                >
                  Submit for Verification
                </button>
              </div>

            </form>

          </div>

        </div>
      </main>
    </div>
  );
};

export default PaymentAccount;