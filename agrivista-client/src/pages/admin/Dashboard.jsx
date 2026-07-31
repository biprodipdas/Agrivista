import { useEffect, useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import {
  Users,
  Package,
  ShoppingBag,
  FileText,
  DollarSign,
  ArrowUpRight,
} from 'lucide-react';

import { getAdminDashboard } from '@/services/adminService';

const Dashboard = () => {

  const [stats, setStats] = useState({
    total_users: 0,
    total_products: 0,
    total_contracts: 0,
    total_orders: 0,
    total_revenue: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {

      const data = await getAdminDashboard();

      setStats(data);

    } catch (error) {

      console.log(error);

    }
  };

  const cards = [
    {
      title: 'Total Users',
      value: stats.total_users,
      icon: Users,
      color: 'from-blue-500 to-indigo-500',
    },
    {
      title: 'Products',
      value: stats.total_products,
      icon: Package,
      color: 'from-emerald-500 to-teal-500',
    },
    {
      title: 'Contracts',
      value: stats.total_contracts,
      icon: FileText,
      color: 'from-amber-500 to-orange-500',
    },
    {
      title: 'Orders',
      value: stats.total_orders,
      icon: ShoppingBag,
      color: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <AdminLayout>

      <div className='flex flex-col md:flex-row md:items-center md:justify-between pb-8 border-b border-slate-800'>

        <div>

          <h1 className='text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400'>
            Admin Dashboard
          </h1>

          <p className='text-sm text-slate-400 mt-1'>
            AGRIVISTA Production Control Panel
          </p>

        </div>

        <div className='mt-4 md:mt-0 px-4 py-2 bg-slate-800/60 rounded-xl border border-slate-700/50 text-xs text-slate-400 font-medium w-fit'>
          Live Overview
        </div>

      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8'>

        {cards.map((stat, index) => {

          const Icon = stat.icon;

          return (

            <div
              key={index}
              className='relative overflow-hidden bg-slate-800/40 backdrop-blur-md border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-all duration-300 group'
            >

              <div className='flex items-center justify-between'>

                <p className='text-sm font-medium text-slate-400'>
                  {stat.title}
                </p>

                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${stat.color} text-white shadow-lg opacity-80 group-hover:opacity-100 transition-opacity`}>

                  <Icon size={20} />

                </div>

              </div>

              <div className='mt-4 flex items-baseline justify-between'>

                <h3 className='text-2xl font-bold text-white tracking-tight'>
                  {Number(stat.value).toLocaleString()}
                </h3>

                <span className='flex items-center text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full'>

                  <ArrowUpRight size={12} className='mr-0.5' />
                  Live

                </span>

              </div>

            </div>
          );
        })}

      </div>

      <div className='mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6'>

        <div className='bg-slate-800/30 border border-slate-800 rounded-2xl p-6'>

          <div className='flex items-center gap-3 mb-4'>

            <div className='p-3 rounded-xl bg-emerald-500/10 text-emerald-400'>
              <DollarSign size={22} />
            </div>

            <div>

              <p className='text-sm text-slate-400'>Total Revenue</p>

              <h2 className='text-3xl font-black text-white'>
                ₹{Number(stats.total_revenue).toLocaleString()}
              </h2>

            </div>

          </div>

          <p className='text-xs text-slate-500'>
            Sum of all paid marketplace and resale orders.
          </p>

        </div>

        <div className='bg-slate-800/30 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between'>

          <div>

            <h3 className='text-lg font-bold text-white mb-2'>
              System Health
            </h3>

            <p className='text-sm text-slate-400'>
              Core marketplace services are operational.
            </p>

          </div>

          <div className='mt-6 grid grid-cols-2 gap-3 text-sm'>

            <div className='rounded-xl bg-slate-900/60 border border-slate-800 p-3'>

              <p className='text-slate-500'>API</p>

              <p className='text-emerald-400 font-bold'>Online</p>

            </div>

            <div className='rounded-xl bg-slate-900/60 border border-slate-800 p-3'>

              <p className='text-slate-500'>Database</p>

              <p className='text-emerald-400 font-bold'>Connected</p>

            </div>

          </div>

        </div>

      </div>

    </AdminLayout>
  );
};

export default Dashboard;