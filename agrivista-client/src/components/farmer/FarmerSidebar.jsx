import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LayoutDashboard,
  Package,
  PlusCircle,
  ClipboardList,
  ArrowRightCircle,
  Handshake,
  Landmark,
  Wallet
} from "lucide-react";

const FarmerSidebar = () => {
  const location = useLocation();
  const { t } = useTranslation();

  const menus = [
    { name: t("sidebar.dashboard", "Dashboard"), path: "/farmer/dashboard", icon: LayoutDashboard },
    { name: t("sidebar.my_products", "My Products"), path: "/farmer/products", icon: Package },
    { name: t("sidebar.incoming_contracts", "Incoming Contracts"), path: "/farmer/incoming-contracts", icon: ClipboardList },
    { name: t("sidebar.negotiations", "Negotiations"), path: "/farmer/negotiations", icon: Handshake },
    { name: t("sidebar.status_guide", "Status Guide"), path: "/farmer/status-guide", icon: ArrowRightCircle },
    { name: t("sidebar.add_product", "Add Product"), path: "/farmer/add-product", icon: PlusCircle },
    { name: t("sidebar.marketplace_orders", "Marketplace Orders"), path: "/farmer/marketplace-orders", icon: Package },
    {
  name: t("sidebar.payment_account", "Payment Account"),
  path: "/payment-account",
  icon: Landmark,
},
{
  name: 'Request Payout',
  path: '/request-payout',
  icon: Wallet,
},

  ];

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-slate-100 flex flex-col justify-between shrink-0 relative z-50">
      <div>
        {/* Top Header Section */}
        <div className="p-6 border-b border-slate-100 flex flex-col justify-center">
          <h1 className="text-2xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-green-600 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            AGRIVISTA
          </h1>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mt-1">
            {t("sidebar.panel_title", "Farmer Panel")}
          </p>
        </div>

        {/* Navigation Items */}
        <nav className="p-4 space-y-1.5">
          {menus.map((menu) => {
            const Icon = menu.icon;
            const active = location.pathname === menu.path;

            return (
              <Link
                key={menu.path}
                to={menu.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-base transition-all duration-200 transform hover:translate-x-1 ${
                  active
                    ? "bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-md shadow-emerald-600/20 font-semibold tracking-wide"
                    : "text-slate-600 hover:bg-slate-50 hover:text-emerald-600"
                }`}
              >
                <Icon
                  size={20}
                  className={
                    active
                      ? "text-white stroke-[2.5]"
                      : "text-slate-400 stroke-[2] group-hover:text-emerald-600"
                  }
                />
                <span>{menu.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};

export default FarmerSidebar;