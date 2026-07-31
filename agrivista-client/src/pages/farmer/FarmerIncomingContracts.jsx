import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { getFarmerContracts, updateContractStatus } from "@/services/contractService";
import FarmerSidebar from "@/components/farmer/FarmerSidebar";
import { Menu } from "lucide-react";

const statusBadge = (status) => {
  const key = String(status || "").toLowerCase();
  if (key.includes("pending")) return "bg-amber-100 text-amber-800";
  if (key.includes("accepted")) return "bg-blue-100 text-blue-800";
  if (key.includes("token_paid")) return "bg-violet-100 text-violet-800";
  if (key.includes("growing")) return "bg-teal-100 text-teal-800";
  if (key.includes("harvest_ready")) return "bg-emerald-100 text-emerald-800";
  if (key.includes("completed")) return "bg-slate-100 text-slate-800";
  return "bg-slate-100 text-slate-700";
};

const FarmerIncomingContracts = () => {
  const { t } = useTranslation();
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    loadContracts();
  }, []);

  const loadContracts = async () => {
    try {
      setLoading(true);
      const data = await getFarmerContracts();
      setContracts(data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDecision = async (contractId, status) => {
    try {
      await updateContractStatus(contractId, status);
      await loadContracts();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50/60 w-full relative">
      {/* Sidebar Responsive Handling */}
      <div className={`fixed inset-y-0 left-0 z-50 transform ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} md:relative md:translate-x-0 transition-transform duration-300 bg-white`}>
        <FarmerSidebar />
      </div>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <main className="flex-1 p-4 sm:p-6 md:p-8 lg:p-10 w-full overflow-x-hidden">
        
        {/* Header Section with Mobile Menu Toggle */}
        <div className="mb-6 md:mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <button 
              type="button"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 text-slate-600 hover:bg-slate-100 rounded-xl md:hidden border border-slate-200"
            >
              <Menu size={20} />
            </button>
            <div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-950 tracking-tight">
                {t("Incoming Contracts")}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5 font-medium">
                {t("Review buyer requests and decide whether to accept or reject each contract.")}
              </p>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="py-20 text-center text-sm font-medium text-slate-500">
            {t("Loading contracts...")}
          </div>
        ) : contracts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-10 text-center text-sm font-medium text-slate-400 max-w-3xl mx-auto">
            {t("No incoming contracts yet.")}
          </div>
        ) : (
          <div className="space-y-4 max-w-3xl mx-auto">
            {contracts.map((contract) => (
              <div key={contract.id} className="rounded-2xl border border-slate-100 bg-white p-5 sm:p-6 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-base sm:text-lg font-bold text-slate-900">{contract.product_name}</p>
                    <div className="text-xs sm:text-sm text-slate-500 font-medium space-y-0.5">
                      <p>{t("Buyer")}: {contract.buyer_name}</p>
                      <p>{t("Quantity")}: {contract.quantity}</p>
                      <p className="text-slate-700 font-semibold">{t("Price")}: ₹{contract.agreed_price}</p>
                    </div>
                  </div>
                  <div className="self-start sm:self-center">
                    <span className={`inline-block rounded-full px-3 py-1 text-xs sm:text-sm font-bold tracking-wide capitalize ${statusBadge(contract.status)}`}>
                      {t(String(contract.status).replace(/_/g, " "))}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5 pt-4 border-t border-slate-50">
                  {/* Pending Status */}
                  {String(contract.status).toLowerCase() === "pending" && (
                    <>
                      <button
                        onClick={() => handleDecision(contract.id, "accepted")}
                        className="cursor-pointer rounded-xl bg-emerald-600 px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-emerald-700 transition-all shadow-2xs"
                      >
                        {t("Accept")}
                      </button>

                      <button
                        onClick={() => handleDecision(contract.id, "rejected")}
                        className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all"
                      >
                        {t("Reject")}
                      </button>
                    </>
                  )}

                  {/* Token Paid Status */}
                  {String(contract.status).toLowerCase() === "token_paid" && (
                    <button
                      onClick={() => handleDecision(contract.id, "growing")}
                      className="cursor-pointer rounded-xl bg-emerald-600 px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-emerald-700 transition-all shadow-2xs"
                    >
                      {t("Start Growing")}
                    </button>
                  )}

                  {/* Growing Status */}
                  {String(contract.status).toLowerCase() === "growing" && (
                    <button
                      onClick={() => handleDecision(contract.id, "harvest_ready")}
                      className="cursor-pointer rounded-xl bg-emerald-600 px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-emerald-700 transition-all shadow-2xs"
                    >
                      {t("Harvest Ready")}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default FarmerIncomingContracts;