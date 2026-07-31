import { useEffect, useState } from 'react';

import AdminLayout from '@/components/admin/AdminLayout';

import {
  getOverview,
  getRevenueTrend,
  getOrdersTrend,
  getUserGrowth,
  getCategorySales,
  getTopFarmers,
  getTopProducts,
  getWarehouseUtilization,
} from '@/services/adminAnalyticsService';

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const COLORS = ['#10b981', '#6366f1', '#f59e0b', '#ec4899', '#8b5cf6'];

const Analytics = () => {
  const [overview, setOverview] = useState(null);
  const [revenueTrend, setRevenueTrend] = useState([]);
  const [ordersTrend, setOrdersTrend] = useState([]);
  const [userGrowth, setUserGrowth] = useState([]);
  const [categorySales, setCategorySales] = useState([]);
  const [topFarmers, setTopFarmers] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [warehouseUtil, setWarehouseUtil] = useState([]);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    const [
      overviewData,
      revenueData,
      ordersData,
      userData,
      categoryData,
      farmersData,
      productsData,
      warehouseData,
    ] = await Promise.all([
      getOverview(),
      getRevenueTrend(),
      getOrdersTrend(),
      getUserGrowth(),
      getCategorySales(),
      getTopFarmers(),
      getTopProducts(),
      getWarehouseUtilization(),
    ]);

    setOverview(overviewData);
    setRevenueTrend(revenueData);
    setOrdersTrend(ordersData);
    setUserGrowth(userData);
    setCategorySales(categoryData);
    setTopFarmers(farmersData);
    setTopProducts(productsData);
    setWarehouseUtil(warehouseData);
  };

  if (!overview) {
    return (
      <AdminLayout>
        <div className='flex h-[80vh] items-center justify-center bg-slate-950'>
          <div className='flex items-center space-x-3 text-emerald-400 font-medium text-sm'>
            <div className='h-3 w-3 rounded-full bg-emerald-500 animate-ping' />
            <span>Loading analytics...</span>
          </div>
        </div>
      </AdminLayout>
    );
  }

  const kpis = [
    { label: 'Total Revenue', value: overview.total_revenue, isCurrency: true },
    { label: 'GMV', value: overview.gmv, isCurrency: true },
    { label: 'Commission', value: overview.platform_commission, isCurrency: true },
    { label: 'Orders Today', value: overview.orders_today },
    { label: 'Active Users', value: overview.active_users },
    { label: 'Farmers', value: overview.active_farmers },
    { label: 'Buyers', value: overview.active_buyers },
    { label: 'Consumers', value: overview.active_consumers },
    { label: 'Inventory Value', value: overview.inventory_value, isCurrency: true },
    { label: 'Warehouse %', value: overview.warehouse_utilization, isPercent: true },
  ];

  return (
    <AdminLayout>
      <div className='min-h-screen bg-slate-950 p-4 sm:p-8 text-slate-100 space-y-8 font-sans'>

        {/* Dashboard Header */}
        <div className='flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-6'>
          <div>
            <div className='flex items-center gap-2 text-emerald-400 text-xs font-semibold tracking-wide uppercase mb-1'>
              <span className='h-2 w-2 rounded-full bg-emerald-400 animate-pulse' /> Live Intelligence
            </div>
            <h1 className='text-3xl font-bold tracking-tight text-white'>
              Platform Analytics
            </h1>
          </div>
          <div className='flex items-center gap-3 bg-slate-900/90 border border-slate-800 px-4 py-2 rounded-2xl backdrop-blur-md self-start md:self-auto'>
            <span className='text-xs text-slate-400 font-medium'>System Health:</span>
            <span className='text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20'>
              99.9% Operational
            </span>
          </div>
        </div>

        {/* KPI Grid */}
        <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4'>
          {kpis.map((item) => (
            <div
              key={item.label}
              className='relative overflow-hidden rounded-2xl bg-slate-900/40 border border-slate-800/80 p-4 sm:p-5 hover:border-slate-700 transition-all duration-300 group hover:shadow-lg hover:shadow-emerald-500/5'
            >
              <div className='absolute -right-4 -top-4 w-16 h-16 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-full blur-xl group-hover:from-emerald-500/20 transition-all' />
              <p className='text-xs font-medium uppercase tracking-wider text-slate-400 group-hover:text-emerald-400 transition-colors'>
                {item.label}
              </p>
              <p className='mt-2 text-xl sm:text-2xl font-bold text-white tracking-tight'>
                {item.isCurrency && '₹'}
                {typeof item.value === 'number'
                  ? item.value.toLocaleString()
                  : item.value}
                {item.isPercent && '%'}
              </p>
            </div>
          ))}
        </div>

        {/* Analytics Main Charts Grid */}
        <div className='grid lg:grid-cols-2 gap-6'>

          {/* Revenue Trend Area Chart */}
          <div className='rounded-3xl bg-slate-900/40 border border-slate-800/80 p-6 backdrop-blur-xl relative overflow-hidden'>
            <div className='flex items-center justify-between mb-6'>
              <h2 className='text-lg font-bold text-white tracking-tight flex items-center gap-2'>
                <span className='h-3 w-1 rounded-full bg-emerald-500' />
                Revenue Performance
              </h2>
              <span className='text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20'>
                Monthly Trend
              </span>
            </div>
            <div className='h-72 w-full'>
              <ResponsiveContainer width='100%' height='100%'>
                <AreaChart data={revenueTrend}>
                  <defs>
                    <linearGradient id='colorRevModern' x1='0' y1='0' x2='0' y2='1'>
                      <stop offset='5%' stopColor='#10b981' stopOpacity={0.4} />
                      <stop offset='95%' stopColor='#10b981' stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray='3 3' stroke='#1e293b' vertical={false} />
                  <XAxis dataKey='month' stroke='#64748b' fontSize={11} tickLine={false} />
                  <YAxis stroke='#64748b' fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderRadius: '16px', borderColor: '#334155', color: '#fff', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)' }}
                  />
                  <Area type='monotone' dataKey='revenue' stroke='#10b981' strokeWidth={3} fillOpacity={1} fill='url(#colorRevModern)' />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Orders Trend Area Chart */}
          <div className='rounded-3xl bg-slate-900/40 border border-slate-800/80 p-6 backdrop-blur-xl relative overflow-hidden'>
            <div className='flex items-center justify-between mb-6'>
              <h2 className='text-lg font-bold text-white tracking-tight flex items-center gap-2'>
                <span className='h-3 w-1 rounded-full bg-indigo-500' />
                Order Volume
              </h2>
              <span className='text-xs font-medium text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-lg border border-indigo-500/20'>
                Total Count
              </span>
            </div>
            <div className='h-72 w-full'>
              <ResponsiveContainer width='100%' height='100%'>
                <AreaChart data={ordersTrend}>
                  <defs>
                    <linearGradient id='colorOrdersModern' x1='0' y1='0' x2='0' y2='1'>
                      <stop offset='5%' stopColor='#6366f1' stopOpacity={0.4} />
                      <stop offset='95%' stopColor='#6366f1' stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray='3 3' stroke='#1e293b' vertical={false} />
                  <XAxis dataKey='month' stroke='#64748b' fontSize={11} tickLine={false} />
                  <YAxis stroke='#64748b' fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderRadius: '16px', borderColor: '#334155', color: '#fff', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)' }}
                  />
                  <Area type='monotone' dataKey='orders' stroke='#6366f1' strokeWidth={3} fillOpacity={1} fill='url(#colorOrdersModern)' />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* User Growth & Donut Share */}
        <div className='grid lg:grid-cols-2 gap-6'>

          {/* User Growth */}
          <div className='rounded-3xl bg-slate-900/40 border border-slate-800/80 p-6 backdrop-blur-xl'>
            <h2 className='text-lg font-bold text-white tracking-tight mb-6 flex items-center gap-2'>
              <span className='h-3 w-1 rounded-full bg-amber-500' />
              User Acquisition Growth
            </h2>
            <div className='h-72 w-full'>
              <ResponsiveContainer width='100%' height='100%'>
                <AreaChart data={userGrowth}>
                  <defs>
                    <linearGradient id='colorUsersModern' x1='0' y1='0' x2='0' y2='1'>
                      <stop offset='5%' stopColor='#f59e0b' stopOpacity={0.4} />
                      <stop offset='95%' stopColor='#f59e0b' stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray='3 3' stroke='#1e293b' vertical={false} />
                  <XAxis dataKey='month' stroke='#64748b' fontSize={11} tickLine={false} />
                  <YAxis stroke='#64748b' fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderRadius: '16px', borderColor: '#334155', color: '#fff' }}
                  />
                  <Area type='monotone' dataKey='users' stroke='#f59e0b' strokeWidth={3} fillOpacity={1} fill='url(#colorUsersModern)' />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Category Sales Donut */}
          <div className='rounded-3xl bg-slate-900/40 border border-slate-800/80 p-6 backdrop-blur-xl'>
            <h2 className='text-lg font-bold text-white tracking-tight mb-6 flex items-center gap-2'>
              <span className='h-3 w-1 rounded-full bg-pink-500' />
              Category Breakdown
            </h2>
            <div className='h-72 w-full flex items-center justify-center'>
              <ResponsiveContainer width='100%' height='100%'>
                <PieChart>
                  <Pie
                    data={categorySales}
                    dataKey='sales'
                    nameKey='category'
                    cx='50%'
                    cy='50%'
                    innerRadius={65}
                    outerRadius={95}
                    paddingAngle={6}
                    stroke='none'
                  >
                    {categorySales.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderRadius: '16px', borderColor: '#334155', color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* Rankings Grid */}
        <div className='grid lg:grid-cols-2 gap-6'>

          {/* Top Farmers */}
          <div className='rounded-3xl bg-slate-900/40 border border-slate-800/80 p-6 backdrop-blur-xl'>
            <h2 className='text-lg font-bold text-white tracking-tight mb-4'>
              Top Performing Farmers
            </h2>
            <div className='space-y-2.5'>
              {topFarmers.map((farmer, index) => (
                <div
                  key={farmer.id}
                  className='flex items-center justify-between p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/50 hover:border-slate-700 transition-all'
                >
                  <div className='flex items-center gap-3'>
                    <div className='h-8 w-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs'>
                      {index + 1}
                    </div>
                    <span className='text-sm font-semibold text-slate-200'>
                      {farmer.name}
                    </span>
                  </div>
                  <span className='text-sm font-bold text-emerald-400'>
                    ₹{Number(farmer.sales).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Products */}
          <div className='rounded-3xl bg-slate-900/40 border border-slate-800/80 p-6 backdrop-blur-xl'>
            <h2 className='text-lg font-bold text-white tracking-tight mb-4'>
              Top Selling Products
            </h2>
            <div className='space-y-2.5'>
              {topProducts.map((product, index) => (
                <div
                  key={product.id}
                  className='flex items-center justify-between p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/50 hover:border-slate-700 transition-all'
                >
                  <div className='flex items-center gap-3'>
                    <div className='h-8 w-8 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs'>
                      {index + 1}
                    </div>
                    <span className='text-sm font-semibold text-slate-200'>
                      {product.name}
                    </span>
                  </div>
                  <span className='text-sm font-bold text-indigo-400'>
                    ₹{Number(product.sales).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Warehouse Utilization Card */}
        <div className='rounded-3xl bg-slate-900/40 border border-slate-800/80 p-6 backdrop-blur-xl space-y-4'>
          <h2 className='text-lg font-bold text-white tracking-tight'>
            Warehouse Storage Health
          </h2>
          <div className='grid gap-4 sm:grid-cols-2'>
            {warehouseUtil.map((warehouse) => (
              <div
                key={warehouse.id}
                className='p-4 rounded-2xl bg-slate-950/60 border border-slate-800/60 space-y-2.5'
              >
                <div className='flex items-center justify-between text-xs font-semibold'>
                  <span className='text-slate-300'>
                    {warehouse.storage_location || `Warehouse #${warehouse.id}`}
                  </span>
                  <span className='text-emerald-400 font-bold'>
                    {warehouse.utilization}%
                  </span>
                </div>
                <div className='h-2.5 w-full bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800'>
                  <div
                    className='h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-500 shadow-sm shadow-emerald-500/50'
                    style={{ width: `${warehouse.utilization}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </AdminLayout>
  );
};

export default Analytics;