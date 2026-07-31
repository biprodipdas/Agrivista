import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LayoutDashboard,
  ShoppingBag,
  FileText,
  Package,
  Warehouse,
  Store,
  PackageCheck,
  LogOut,
  Landmark,
  Wallet
} from "lucide-react";

const BuyerSidebar = () => {
  const { t } = useTranslation();

  // dynamic translated menus
  const menus = [
    { name: t("dashboard", "Dashboard"), path: "/buyer/dashboard", icon: LayoutDashboard },
    { name: t("available_products", "Available Products"), path: "/buyer/available-products", icon: Package },
    { name: t("my_contracts", "My Contracts"), path: "/buyer/my-contracts", icon: FileText },
    { name: t("inventory", "Inventory"), path: "/buyer/inventory", icon: ShoppingBag },
    { name: t("warehouse", "Warehouse"), path: "/buyer/warehouse", icon: Warehouse },
    { name: t("my_resale", "My Resale"), path: "/buyer/resale", icon: Store },
    { name: t("resale_orders", "Resale Orders"), path: "/buyer/resale-orders", icon: PackageCheck },
    {
  name: 'Payment Account',
  path: '/payment-account',
  icon: Landmark,
},
{
  name: 'Request Payout',
  path: '/request-payout',
  icon: Wallet,
},

  ];

  return (
    <aside className="w-64 min-h-screen bg-white text-slate-700 border-r border-slate-100 flex flex-col justify-between shrink-0 relative z-50">
      
      {/* Top Header Section */}
      <div>
        <div className="p-6 border-b border-slate-100 flex flex-col justify-center">
          <h1 className="text-2xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-green-600 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            AGRIVISTA
          </h1>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mt-1">
            {t("buyer_panel", "Buyer Management")}
          </p>
        </div>

        {/* Navigation Items */}
        <nav className="p-4 space-y-1.5">
          {menus.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-base transition-all duration-200 transform hover:translate-x-1 ${
                    isActive
                      ? "bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-md shadow-emerald-600/20 font-semibold tracking-wide"
                      : "text-slate-600 hover:bg-slate-50 hover:text-emerald-600"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      size={20}
                      className={
                        isActive
                          ? "text-white stroke-[2.5]"
                          : "text-slate-400 stroke-[2] group-hover:text-emerald-600"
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

 

    </aside>
  );
};

export default BuyerSidebar;