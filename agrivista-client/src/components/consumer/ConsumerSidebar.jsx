import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingBag,
  Heart,
  ShoppingCart,
  Truck,
  User,
  Menu,
  X
} from "lucide-react";

const ConsumerSidebar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false); 

  const menus = [
    { name: "Dashboard", path: "/consumer/dashboard", icon: LayoutDashboard },
    { name: "Marketplace", path: "/marketplace", icon: ShoppingBag },
    { name: "Wishlist", path: "/wishlist", icon: Heart },
    { name: "Cart", path: "/cart", icon: ShoppingCart },
    { name: "My Orders", path: "/consumer/orders", icon: Truck },
    {name : "My Resale Oders", path : "/consumer/resale-orders", icon: Truck },
    {name : "profile", path : "/consumer/profile", icon: User }
  ];

  return (
    <>
      {/* --- MOBILE TOP BAR --- */}
      <div className="md:hidden w-full bg-white h-16 px-5 flex items-center justify-between border-b border-slate-100 sticky top-0 z-50">
        <h1 className="text-xl font-extrabold text-emerald-600 tracking-tight flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
          Consumer
        </h1>
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="p-2 text-slate-600 hover:bg-slate-50 border border-slate-100 rounded-xl transition"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* --- SIDEBAR CONTAINER --- */}
      <div className={`
        fixed md:sticky top-16 md:top-0 left-0 w-full md:w-64 h-[calc(100vh-64px)] md:h-screen 
        bg-white border-r border-slate-100 p-6 flex flex-col justify-between z-40 transition-all duration-300 overflow-y-auto shrink-0
        ${isOpen ? "block" : "hidden md:flex"}
      `}>
        <div>
          {/* Brand Header (Desktop Only) */}
          <div className="px-3 mb-8 hidden md:block">
            <h2 className="text-xl font-extrabold text-emerald-600 tracking-tight flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
              Consumer Panel
            </h2>
          </div>

          {/* Navigation Menus */}
          <nav className="space-y-1.5">
            {menus.map((menu) => {
              const Icon = menu.icon;
              const active = location.pathname === menu.path;
              
              return (
                <Link
                  key={menu.path}
                  to={menu.path}
                  onClick={() => setIsOpen(false)} // মেনু ক্লিক করলে মোবাইল ভিউ বন্ধ হবে
                  className={`flex items-center gap-3.5 px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                    active 
                      ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/15 tracking-wide" 
                      : "text-slate-600 hover:bg-slate-50 hover:text-emerald-600"
                  }`}
                >
                  <Icon 
                    size={18} 
                    className={active ? "stroke-[2.5]" : "stroke-[2] text-slate-400 group-hover:text-emerald-600"} 
                  />
                  <span>{menu.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

      
      </div>
    </>
  );
};

export default ConsumerSidebar;