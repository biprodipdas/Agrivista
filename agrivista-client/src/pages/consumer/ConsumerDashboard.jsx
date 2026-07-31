import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ConsumerSidebar from "@/components/consumer/ConsumerSidebar";
import {
  getConsumerDashboard,
  getConsumerRecentOrders
} from "@/services/orderService";
import { getWishlistCount } from "@/services/wishlistService";

import {
  Package,
  Clock,
  Truck,
  Heart,
  ShoppingCart,
  IndianRupee,
  Store,
  Tractor,
  Home 
} from "lucide-react";

const ConsumerDashboard = () => {
  const navigate = useNavigate();
  const [recentOrders, setRecentOrders] = useState([]);
  const [stats, setStats] = useState({
    totalOrders: 0,
    marketplaceOrders: 0,
    resaleOrders: 0,

    pendingOrders: 0,
    pendingMarketplace: 0,
    pendingResale: 0,

    deliveredOrders: 0,
    deliveredMarketplace: 0,
    deliveredResale: 0,

    wishlistCount: 0,
    cartCount: 0,
    totalSpent: 0
  });

  const loadDashboard = async () => {
    try {
      const response = await getConsumerDashboard();

      if (response && response.dashboard) {
        setStats(response.dashboard);
      } else {
        setStats(response);
      }

      const orderResponse = await getConsumerRecentOrders();
      setRecentOrders(orderResponse);
    } catch (error) {
      console.log("Dashboard fetch error:", error);
    }
  };

  const loadWishlistCount = async () => {
    try {
      const count = await getWishlistCount();
      setStats(prev => ({ ...prev, wishlistCount: count }));
    } catch (error) {
      console.log("Wishlist count fetch error:", error);
    }
  };

  useEffect(() => {
    loadDashboard();
    loadWishlistCount();

    const handleDashboardUpdate = () => {
      loadDashboard();
      loadWishlistCount();
    };

    window.addEventListener("dashboardUpdate", handleDashboardUpdate);
    return () => {
      window.removeEventListener("dashboardUpdate", handleDashboardUpdate);
    };
  }, []);

  return (
    <div className="flex flex-col md:flex-row bg-slate-50/75 min-h-screen w-full overflow-x-hidden antialiased">
      
      {/* Responsive Sidebar */}
      <ConsumerSidebar />

      {/* Main Content Area */}
      <div className="flex-1 p-5 sm:p-8 lg:p-10 max-w-7xl mx-auto w-full transition-all duration-300">
        
        {/* Header Section */}
        <div className="mb-8 border-b border-slate-100 pb-5">
          <h1 className="text-3xl sm:text-4xl font-black text-zinc-900 tracking-tight">
            Welcome Back 👋
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1.5 font-semibold uppercase tracking-wider">
            Consumer Dashboard Overview
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          
          {/* Total Orders Split Card */}
          <Card
            title="Total Orders"
            value={stats.totalOrders}
            icon={<Package size={22} />}
            marketplace={stats.marketplaceOrders || 0}
            resale={stats.resaleOrders || 0}
          />

          {/* Pending Orders Split Card */}
          <Card
            title="Pending Orders"
            value={stats.pendingOrders}
            icon={<Clock size={22} />}
            marketplace={stats.pendingMarketplace || 0}
            resale={stats.pendingResale || 0}
          />

          {/* Delivered Split Card */}
          <Card
            title="Delivered"
            value={stats.deliveredOrders}
            icon={<Truck size={22} />}
            marketplace={stats.deliveredMarketplace || 0}
            resale={stats.deliveredResale || 0}
          />

          {/* Regular Single Metrics */}
          <Card
            title="Wishlist"
            value={stats.wishlistCount}
            icon={<Heart size={22} />}
          />
          
          <Card
            title="Cart Items"
            value={stats.cartCount}
            icon={<ShoppingCart size={22} />}
          />

          <Card
            title="Total Spent"
            value={`₹${stats.totalSpent}`}
            icon={<IndianRupee size={22} />}
          />

        </div>

        {/* Bottom Blocks Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          
          {/* Recent Orders List */}
          <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-xs hover:shadow-md transition-all duration-300">
            <h2 className="font-extrabold text-xl text-zinc-900 tracking-tight relative pb-3 border-b border-slate-50">
              Recent Orders
            </h2>
            
            <div className="space-y-3.5 mt-5 max-h-[380px] overflow-y-auto pr-1">
              {recentOrders.length === 0 ? (
                <div className="flex items-center justify-center py-12">
                  <p className="text-zinc-400 text-sm font-medium bg-slate-50 px-4 py-2 rounded-full border border-dashed border-slate-200">
                    No Orders Found
                  </p>
                </div>
              ) : (
                recentOrders.map(order => (
                  <div key={order.id} className="flex items-center justify-between border border-slate-100 rounded-2xl p-3.5 hover:bg-slate-50/70 hover:border-slate-200/60 transition-all duration-200 group/item">
                    <div className="flex items-center gap-4">
                      <div className="relative overflow-hidden rounded-xl bg-slate-100 border border-slate-200/40">
                        <img
                          src={order.product_image || "/placeholder.jpg"} 
                          className="w-14 h-14 object-cover transform group-hover/item:scale-105 transition-transform duration-300"
                          alt={order.product_name}
                        />
                      </div>
                      <div>
                        <h3 className="font-bold text-zinc-800 text-sm sm:text-base line-clamp-1 group-hover/item:text-zinc-950 transition-colors">
                          {order.product_name}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`inline-flex items-center text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                            order.status?.toLowerCase() === 'delivered' 
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' 
                              : 'bg-amber-50 text-amber-700 border border-amber-100'
                          }`}>
                            {order.status}
                          </span>
                          
                          {/* Resale or Marketplace Tag */}
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                            {order.is_resale ? 'Buyer Resale' : 'Farmer Direct'}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="font-extrabold text-zinc-950 text-base sm:text-lg tracking-tight bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100 group-hover/item:bg-white transition-colors">
                      ₹{order.total_price}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-xs hover:shadow-md transition-all duration-300">
            <h2 className="font-extrabold text-xl text-zinc-900 tracking-tight relative pb-3 border-b border-slate-50 mb-6">
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              
              <button
                onClick={() => navigate("/")}
                className="col-span-2 sm:col-span-1 flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-900 active:scale-[0.98] text-white text-xs sm:text-sm font-bold rounded-2xl py-4 transition-all shadow-md shadow-slate-900/10 cursor-pointer text-center"
              >
                <Home size={18} />
                <span>Home Page</span>
              </button>

              <button
                onClick={() => navigate("/marketplace")}
                className="group bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white text-xs sm:text-sm font-bold rounded-2xl py-4 transition-all shadow-md shadow-emerald-600/10 cursor-pointer text-center"
              >
                Marketplace
              </button>

              <button
                onClick={() => navigate("/cart")}
                className="bg-zinc-900 hover:bg-black active:scale-[0.98] text-white text-xs sm:text-sm font-bold rounded-2xl py-4 transition-all shadow-md shadow-zinc-950/10 cursor-pointer text-center"
              >
                Cart
              </button>

              <button
                onClick={() => navigate("/consumer/orders")}
                className="bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white text-xs sm:text-sm font-bold rounded-2xl py-4 transition-all shadow-md shadow-blue-600/10 cursor-pointer text-center"
              >
                My Orders
              </button>

              <button
                onClick={() => navigate("/wishlist")}
                className="bg-rose-600 hover:bg-rose-700 active:scale-[0.98] text-white text-xs sm:text-sm font-bold rounded-2xl py-4 transition-all shadow-md shadow-pink-600/10 cursor-pointer text-center"
              >
                Wishlist
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

{/* Multi-purpose Metric Card Component */}
const Card = ({ title, value, icon, marketplace, resale }) => {
  const hasSubStats = marketplace !== undefined && resale !== undefined;

  return (
    <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-xs hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 group relative overflow-hidden flex flex-col justify-between">
      
      {/* Top Main Stat */}
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-widest text-zinc-400">
            {title}
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-zinc-900 tracking-tight">
            {value}
          </h2>
        </div>
        <div className="bg-slate-50 text-zinc-700 p-3.5 rounded-2xl border border-slate-100 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-transparent transition-all duration-300">
          {icon}
        </div>
      </div>

      {/* Sub Breakdown Stats (Marketplace vs Resale) */}
      {hasSubStats && (
        <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs">
          <div className="flex items-center gap-1.5 text-slate-600 font-semibold bg-emerald-50/60 px-2.5 py-1.5 rounded-xl border border-emerald-100/60">
            <Tractor size={13} className="text-emerald-600" />
            <span>Farmer:</span>
            <span className="font-extrabold text-emerald-700 ml-auto">{marketplace}</span>
          </div>

          <div className="flex items-center gap-1.5 text-slate-600 font-semibold bg-blue-50/60 px-2.5 py-1.5 rounded-xl border border-blue-100/60">
            <Store size={13} className="text-blue-600" />
            <span>Buyer:</span>
            <span className="font-extrabold text-blue-700 ml-auto">{resale}</span>
          </div>
        </div>
      )}

    </div>
  );
};

export default ConsumerDashboard;