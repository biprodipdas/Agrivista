import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next"; 

import BuyerSidebar from "@/components/buyer/BuyerSidebar";
import { Menu } from "lucide-react";

import { getBuyerWarehouse } from "@/services/warehouseService";

const BuyerWarehouse = () => {
  const { t } = useTranslation(); 

  const [warehouse, setWarehouse] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    loadWarehouse();
  }, []);

  const loadWarehouse = async () => {
    try {
      const data = await getBuyerWarehouse();
      setWarehouse(data || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50/60 w-full relative">
      {/* Sidebar Responsive Handling */}
      <div
        className={`fixed inset-y-0 left-0 z-50 transform ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:relative md:translate-x-0 transition-transform duration-300 bg-white`}
      >
        <BuyerSidebar />
      </div>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-6 md:p-8 lg:p-10 w-full overflow-x-hidden">
        {/* Header Section with Mobile Menu Toggle */}
        <div className="mb-6 md:mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 text-slate-600 hover:bg-slate-100 rounded-xl md:hidden border border-slate-200 shrink-0"
            >
              <Menu size={20} />
            </button>
            <div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-950 tracking-tight">
                {t("buyer_warehouse_title", "Buyer Warehouse")}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5 font-medium">
                {t(
                  "buyer_warehouse_subtitle",
                  "Products available inside warehouse"
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Dynamic Content Renderer */}
        {loading ? (
          <div className="py-20 text-center text-sm font-medium text-slate-500">
            {t("loading", "Loading...")}
          </div>
        ) : warehouse.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-8 sm:p-12 text-center text-sm font-semibold text-slate-400 max-w-xl mx-auto mt-6">
            {t("no_products_found", "No Products Found")}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-7xl">
            {warehouse.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-100 p-4 sm:p-5 shadow-xs flex flex-col justify-between hover:border-slate-200/80 transition duration-200"
              >
                <div>
                  {/* Image Container Wrapper */}
                  <div className="w-full aspect-video sm:h-48 overflow-hidden rounded-xl bg-slate-50 border border-slate-100/50">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition duration-300 hover:scale-105"
                    />
                  </div>

                  {/* Product Title Headings */}
                  <div className="mt-4 pb-3 border-b border-slate-50">
                    <h2 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight line-clamp-1">
                      {item.name}
                    </h2>
                    <p className="text-xs font-semibold text-slate-400 mt-0.5">
                      {item.category_name}
                    </p>
                  </div>

                  {/* Stock Grid Data Grid Info */}
                  <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs font-medium text-slate-600">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        {t("available", "Available")}
                      </span>
                      <span className="text-slate-900 font-bold">
                        {item.available_quantity}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        {t("reserved", "Reserved")}
                      </span>
                      <span className="text-slate-900 font-bold">
                        {item.reserved_quantity}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        {t("purchase_price", "Purchase Price")}
                      </span>
                      <span className="text-slate-950 font-black">
                        ₹{item.purchase_price ?? 0}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        {t("damaged", "Damaged")}
                      </span>
                      <span className="text-rose-600 font-bold">
                        {item.damaged_quantity}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        {t("batch", "Batch")}
                      </span>
                      <span className="text-slate-700 truncate block">
                        {item.batch_number || t("not_available", "N/A")}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        {t("storage", "Storage")}
                      </span>
                      <span className="text-slate-700 truncate block">
                        {item.storage_location || t("not_available", "N/A")}
                      </span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        {t("expiry", "Expiry")}
                      </span>
                      <span className="text-amber-700 font-semibold">
                        {item.expiry_date || t("not_available", "N/A")}
                      </span>
                    </div>
                  </div>
                </div>

                {/* View Action Link Button */}
                <div className="mt-5 pt-1">
                  <Link
                    to={`/buyer/warehouse/${item.id}`}
                    className="block w-full bg-blue-600 hover:bg-blue-700 text-center text-white font-bold text-xs sm:text-sm py-2.5 rounded-xl shadow-xs transition cursor-pointer"
                  >
                    {t("view_details", "View Details")}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default BuyerWarehouse;