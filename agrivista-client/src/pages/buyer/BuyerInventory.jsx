import { useEffect, useState } from "react";
import BuyerSidebar from "@/components/buyer/BuyerSidebar";
import { getBuyerInventory } from "@/services/contractService";
import { Menu } from "lucide-react";
import { useTranslation } from "react-i18next"; 

const BuyerInventory = () => {
  const { t } = useTranslation(); 

  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    loadInventory();
  }, []);

  const loadInventory = async () => {
    try {
      const data = await getBuyerInventory();
      setInventory(data || []);
    } catch (error) {
      console.error(error);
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
                {t("buyer_inventory_title", "Buyer Inventory")}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5 font-medium">
                {t(
                  "buyer_inventory_subtitle",
                  "Products purchased through completed contracts."
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Inventory List / Grid Sections */}
        {loading ? (
          <div className="py-20 text-center text-sm font-medium text-slate-500">
            {t("loading_inventory", "Loading Inventory...")}
          </div>
        ) : inventory.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-8 sm:p-12 text-center text-sm font-semibold text-slate-400 max-w-xl mx-auto mt-6">
            {t("no_inventory_available", "No Inventory Available")}
          </div>
        ) : (
          <div className="grid gap-4 sm:gap-6 grid-cols-1 lg:grid-cols-2 max-w-7xl">
            {inventory.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-white p-5 sm:p-6 border border-slate-100 shadow-xs flex flex-col justify-between hover:border-slate-200/80 transition duration-200"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-1 sm:space-y-1.5 flex-1">
                    <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                      {item.name}
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 sm:gap-y-1.5 pt-2">
                      <p className="text-xs sm:text-sm font-medium text-slate-500">
                        <span className="font-bold text-slate-400 uppercase text-[10px] sm:text-[11px] tracking-wide block">
                          {t("category", "Category")}
                        </span>
                        {item.category_name}
                      </p>
                      <p className="text-xs sm:text-sm font-medium text-slate-500">
                        <span className="font-bold text-slate-400 uppercase text-[10px] sm:text-[11px] tracking-wide block">
                          {t("quantity", "Quantity")}
                        </span>
                        {item.available_quantity} {item.unit}
                      </p>
                      <p className="text-xs sm:text-sm font-medium text-slate-500">
                        <span className="font-bold text-slate-400 uppercase text-[10px] sm:text-[11px] tracking-wide block">
                          {t("purchase_price", "Purchase Price")}
                        </span>
                        ₹{item.purchase_price}
                      </p>
                      <p className="text-xs sm:text-sm font-medium text-slate-500">
                        <span className="font-bold text-slate-400 uppercase text-[10px] sm:text-[11px] tracking-wide block">
                          {t("location", "Location")}
                        </span>
                        {item.location}
                      </p>
                    </div>
                  </div>

                  <div className="self-start sm:self-auto shrink-0">
                    <span className="inline-block rounded-xl bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700 uppercase tracking-wider border border-emerald-100">
                      {t(`status_${item.status?.toLowerCase()}`, item.status)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default BuyerInventory;