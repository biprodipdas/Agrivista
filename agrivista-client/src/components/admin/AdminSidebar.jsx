import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Package,
  FileText,
  ShoppingBag,
  Star,
  Store,
  Wallet,
  Settings,
  LogOut,
  X,
  Receipt,
  BarChart3
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
  {
  name: 'Analytics',
  path: '/admin/analytics',
  icon: BarChart3,
},
  { name: "Users", path: "/admin/users", icon: Users },
  { name: "Products", path: "/admin/products", icon: Package },
  {name : "Resale Products", path: "/admin/resale-listings", icon: Store },
  { name: "Contracts", path: "/admin/contracts", icon: FileText },
  { name: "Orders", path: "/admin/orders", icon: ShoppingBag },
  {
  name: 'Warehouse',
  path: '/admin/warehouse-inventory',
  icon: Package,
},
{
  name: 'Payments',
  path: '/admin/payments',
  icon: Receipt,
},
{
  name: 'Payouts',
  path: '/admin/payouts',
  icon: Wallet,
},
  { name: "Settings", path: "/admin/settings", icon: Settings },
];

const AdminSidebar = ({ isMobileOpen, setIsMobileOpen }) => {
  return (
    <>
      {/* Mobile Backdrop / Shadow Overlay */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-40 md:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`w-64 min-h-screen bg-slate-950 text-slate-300 border-r border-slate-800 flex flex-col justify-between shrink-0 fixed md:static top-0 left-0 bottom-0 z-50 transform transition-transform duration-300 ease-in-out ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Top Header Section */}
        <div>
          <div className="p-6 border-b border-slate-800/60 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-500">
                AGRIVISTA
              </h1>
              <p className="text-xs font-semibold text-emerald-500/70 uppercase tracking-widest mt-1">
                Admin Management
              </p>
            </div>

            {/* Mobile Close Button */}
            <button
              onClick={() => setIsMobileOpen(false)}
              className="md:hidden text-slate-400 hover:text-white p-1 rounded-lg"
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="p-4 space-y-1.5">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 transform hover:translate-x-1 ${
                      isActive
                        ? "bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-lg shadow-emerald-900/40 font-semibold"
                        : "text-slate-400 hover:bg-slate-900 hover:text-slate-100"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        size={20}
                        className={
                          isActive
                            ? "text-white"
                            : "text-slate-400 group-hover:text-slate-200"
                        }
                      />
                      <span>{item.name}</span>
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Bottom Logout Button */}
        <div className="p-4 border-t border-slate-800/60">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-rose-400 hover:bg-rose-950/30 hover:text-rose-300 transition-all duration-200">
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;