import { useEffect, useMemo, useState } from "react";
import BuyerSidebar from "@/components/buyer/BuyerSidebar";
import { getBuyerStats } from "@/services/orderService";
import { getBuyerContracts } from "@/services/contractService";
import { getProducts } from "@/services/productService";
import { fetchBuyerTotalSpent } from "@/services/paymentService";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next"; // i18n ইমপোর্ট
import {
  Menu,
  ShoppingBag,
  FileText,
  IndianRupee,
  Sprout,
  ArrowRight,
  Boxes,
  Sparkles,
  Globe,
  ChevronDown,
} from "lucide-react";

const BuyerDashboard = () => {
  const { t, i18n } = useTranslation(); // Translation hook
  const [stats, setStats] = useState({
    total_orders: 0,
    pending_orders: 0,
    delivered_orders: 0,
  });
  const [contracts, setContracts] = useState([]);
  const [products, setProducts] = useState([]);
  const [totalSpent, setTotalSpent] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false); 

  const languages = [
    { code: "en", name: "English" },
    { code: "bn", name: "বাংলা" },
    { code: "hi", name: "हिन्दी" },
  ];

  const handleLanguageChange = (langCode) => {
    i18n.changeLanguage(langCode);
    setIsLangDropdownOpen(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [statsData, contractData, productData, totalSpentData] =
        await Promise.all([
          getBuyerStats(),
          getBuyerContracts(),
          getProducts(),
          fetchBuyerTotalSpent(),
        ]);

      setStats(statsData);
      setContracts(contractData || []);
      setProducts(productData || []);
      if (totalSpentData?.success) {
        setTotalSpent(totalSpentData.totalSpent);
      }
    } catch (error) {
      console.error("Dashboard data load error:", error);
    } finally {
      setLoading(false);
    }
  };

  const summary = useMemo(() => {
    const active = contracts.filter((contract) =>
      ["accepted", "token_paid", "growing", "harvest_ready"].includes(
        String(contract.status).toLowerCase()
      )
    ).length;

    const inventoryReady = contracts.filter(
      (contract) => String(contract.status).toLowerCase() === "harvest_ready"
    ).length;

    return {
      active,
      inventoryReady,
      availableCount: products.length,
    };
  }, [contracts, products]);

  return (
    <div className="flex min-h-screen bg-slate-50/80 w-full relative antialiased font-sans">
      {/* Sidebar Responsive Handling */}
      <div
        className={`fixed inset-y-0 left-0 z-50 transform ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:relative md:translate-x-0 transition-transform duration-300 bg-white border-r border-slate-200/80`}
      >
        <BuyerSidebar />
      </div>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-40 md:hidden transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <main className="flex-1 p-4 sm:p-6 md:p-8 lg:p-10 w-full overflow-x-hidden">
        {/* Header Section with Language Switcher */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/70 shadow-xs">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 rounded-2xl md:hidden border border-slate-200 transition-colors"
            >
              <Menu size={20} />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  {t("buyer_dashboard_title", "Buyer Dashboard")}
                </h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                  <Sparkles size={12} /> {t("live", "Live")}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">
                {t(
                  "dashboard_subtitle",
                  "Quick access to products, contracts, and inventory management."
                )}
              </p>
            </div>
          </div>

          {/* Language Switcher Dropdown */}
          <div className="relative self-end sm:self-auto">
            <button
              onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
              className="flex items-center gap-2 px-4 py-2 bg-slate-100/80 hover:bg-slate-200/70 text-slate-700 rounded-2xl border border-slate-200 transition-all font-medium text-sm"
            >
              <Globe size={18} className="text-emerald-600" />
              <span>
                {languages.find((lang) => lang.code === i18n.language)?.name ||
                  "English"}
              </span>
              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${
                  isLangDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown Menu */}
            {isLangDropdownOpen && (
              <>
                {/* Backdrop to close dropdown on outside click */}
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setIsLangDropdownOpen(false)}
                />

                <div className="absolute right-0 mt-2 w-40 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-20 transition-all">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => handleLanguageChange(lang.code)}
                      className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center justify-between ${
                        i18n.language === lang.code
                          ? "bg-emerald-50 text-emerald-700 font-bold"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      }`}
                    >
                      {lang.name}
                      {i18n.language === lang.code && (
                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                      )}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {loading ? (
          <div className="py-32 text-center flex flex-col items-center justify-center gap-3">
            <div className="w-8 h-8 border-3 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm font-semibold text-slate-500">
              {t("loading_overview", "Loading overview...")}
            </p>
          </div>
        ) : (
          <section className="space-y-8 max-w-7xl">
            {/* Stats Overview Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {/* Stat 1: Available Products */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all group">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
                    {t("available_products", "Available Products")}
                  </span>
                  <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-600 group-hover:scale-110 transition-transform">
                    <ShoppingBag size={22} />
                  </div>
                </div>
                <p className="text-3xl font-black text-slate-900 tracking-tight">
                  {summary.availableCount}
                </p>
                <p className="text-xs text-slate-500 font-medium mt-2">
                  {t(
                    "stat_products_desc",
                    "Items you can create contracts for."
                  )}
                </p>
              </div>

              {/* Stat 2: Active Contracts */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all group">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
                    {t("active_contracts", "Active Contracts")}
                  </span>
                  <div className="p-3 rounded-2xl bg-sky-50 text-sky-600 group-hover:scale-110 transition-transform">
                    <FileText size={22} />
                  </div>
                </div>
                <p className="text-3xl font-black text-emerald-600 tracking-tight">
                  {summary.active}
                </p>
                <p className="text-xs text-slate-500 font-medium mt-2">
                  {t("stat_contracts_desc", "Contracts in progress.")}
                </p>
              </div>

              {/* Stat 3: Total Spent */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all group">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
                    {t("total_spent", "Total Spent")}
                  </span>
                  <div className="p-3 rounded-2xl bg-amber-50 text-amber-600 group-hover:scale-110 transition-transform">
                    <IndianRupee size={22} />
                  </div>
                </div>
                <p className="text-3xl font-black text-slate-900 tracking-tight">
                  ₹{totalSpent.toLocaleString("en-IN")}
                </p>
                <p className="text-xs text-slate-500 font-medium mt-2">
                  {t("stat_spent_desc", "Committed contract value.")}
                </p>
              </div>

              {/* Stat 4: Harvest Ready */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all group">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
                    {t("harvest_ready", "Harvest Ready")}
                  </span>
                  <div className="p-3 rounded-2xl bg-indigo-50 text-indigo-600 group-hover:scale-110 transition-transform">
                    <Sprout size={22} />
                  </div>
                </div>
                <p className="text-3xl font-black text-amber-500 tracking-tight">
                  {summary.inventoryReady}
                </p>
                <p className="text-xs text-slate-500 font-medium mt-2">
                  {t("stat_harvest_desc", "Ready goods in inventory.")}
                </p>
              </div>
            </div>

            {/* Navigation Quick Links Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {/* Quick Link 1 */}
              <Link
                to="/buyer/available-products"
                className="group relative rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3.5 rounded-2xl bg-emerald-500/10 text-emerald-600">
                    <ShoppingBag size={24} />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <ArrowRight size={16} />
                  </div>
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
                    {t("available_products", "Available Products")}
                  </p>
                  <p className="mt-1 text-xl font-bold text-slate-900 tracking-tight">
                    {t("browse_listings", "Browse all listings")}
                  </p>
                </div>
              </Link>

              {/* Quick Link 2 */}
              <Link
                to="/buyer/my-contracts"
                className="group relative rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3.5 rounded-2xl bg-sky-500/10 text-sky-600">
                    <FileText size={24} />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                    <ArrowRight size={16} />
                  </div>
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
                    {t("my_contracts", "My Contracts")}
                  </p>
                  <p className="mt-1 text-xl font-bold text-slate-900 tracking-tight">
                    {t("track_deals", "Track your deals")}
                  </p>
                </div>
              </Link>

              {/* Quick Link 3 */}
              <Link
                to="/buyer/inventory"
                className="group relative rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden sm:col-span-2 md:col-span-1"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3.5 rounded-2xl bg-amber-500/10 text-amber-600">
                    <Boxes size={24} />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                    <ArrowRight size={16} />
                  </div>
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
                    {t("inventory", "Inventory")}
                  </p>
                  <p className="mt-1 text-xl font-bold text-slate-900 tracking-tight">
                    {t("harvest_ready_goods", "Harvest-ready goods")}
                  </p>
                </div>
              </Link>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default BuyerDashboard;