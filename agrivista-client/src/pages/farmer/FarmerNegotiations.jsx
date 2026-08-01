import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { getFarmerNegotiations, updateNegotiationStatus } from "@/services/negotiationService";
import FarmerSidebar from "@/components/farmer/FarmerSidebar";
import { Handshake, CheckCircle, XCircle, MessageSquare, Phone, Menu } from "lucide-react";

const FarmerNegotiations = () => {
  const { t } = useTranslation();
  const [negotiations, setNegotiations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); 

  useEffect(() => {
    loadNegotiations();
  }, []);

  const loadNegotiations = async () => {
    try {
      const data = await getFarmerNegotiations();
      setNegotiations(data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateNegotiationStatus(id, status);
      loadNegotiations();
    } catch (error) {
      alert(t("negotiations.alert_failed", "Failed to update status"));
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50/80 w-full relative antialiased font-sans">
      {/* Mobile Responsive Sidebar Wrapper */}
      <div
        className={`fixed inset-y-0 left-0 z-50 transform ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:relative md:translate-x-0 transition-transform duration-300 bg-white border-r border-slate-200/80`}
      >
        <FarmerSidebar />
      </div>

      {/* Backdrop overlay when mobile sidebar is open */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-40 md:hidden transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-6 md:p-8 lg:p-10 w-full overflow-x-hidden">
        {/* 📱 Header with Mobile Menu Button */}
        <div className="mb-6 flex items-center gap-4 bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/70 shadow-xs">
          <button
            type="button"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 rounded-2xl md:hidden border border-slate-200 transition-colors"
          >
            <Menu size={20} />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <Handshake className="text-amber-500 shrink-0" size={24} />
              {t("negotiations.title", "Negotiation Offers Received")}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">
              {t("negotiations.subtitle", "Review price offers sent by buyers and accept or reject them.")}
            </p>
          </div>
        </div>

        {loading ? (
          <div className="py-20 text-center flex flex-col items-center justify-center gap-3">
            <div className="w-8 h-8 border-3 border-amber-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm font-semibold text-slate-500">
              {t("negotiations.loading", "Loading offers...")}
            </p>
          </div>
        ) : negotiations.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-3xl border border-slate-200/80 text-slate-400 font-medium text-sm shadow-xs">
            {t("negotiations.no_offers", "No negotiation offers received yet.")}
          </div>
        ) : (
          <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl">
            {negotiations.map((item) => (
              <div
                key={item.id}
                className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700 truncate">
                      {t("negotiations.product", "Product")}: {item.product_name}
                    </span>
                    <span
                      className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full shrink-0 ${
                        item.status === "Accepted"
                          ? "bg-emerald-100 text-emerald-700"
                          : item.status === "Rejected"
                          ? "bg-red-100 text-red-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {item.status === "Accepted"
                        ? t("negotiations.status_accepted", "Accepted")
                        : item.status === "Rejected"
                        ? t("negotiations.status_rejected", "Rejected")
                        : t("negotiations.status_pending", "Pending")}
                    </span>
                  </div>

                  <div className="space-y-1.5 text-sm mb-4">
                    <p className="font-extrabold text-slate-900">
                      {t("negotiations.buyer", "Buyer")}: {item.buyer_name}
                    </p>
                    <p className="text-xs text-slate-500 flex items-center gap-1.5 font-medium">
                      <Phone size={13} className="text-slate-400" /> {item.buyer_phone || "N/A"}
                    </p>

                    <div className="pt-3 border-t border-slate-100 mt-3 space-y-1">
                      <p className="text-xs font-medium text-slate-400">
                        {t("negotiations.original_price", "Original Price")}: ₹{item.original_price}
                      </p>
                      <p className="text-lg font-black text-amber-600">
                        {t("negotiations.offered_price", "Offered Price")}: ₹{item.proposed_price}
                      </p>
                      <p className="text-xs font-semibold text-slate-600">
                        {t("negotiations.quantity", "Quantity")}: {item.quantity}
                      </p>
                    </div>

                    {item.message && (
                      <div className="mt-3 p-3 bg-slate-50/80 rounded-2xl text-xs text-slate-600 flex items-start gap-2 border border-slate-100">
                        <MessageSquare size={14} className="mt-0.5 shrink-0 text-slate-400" />
                        <span className="italic">"{item.message}"</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                {item.status === "Pending" ? (
                  <div className="flex gap-2.5 pt-4 border-t border-slate-100">
                    <button
                      onClick={() => handleStatusChange(item.id, "Rejected")}
                      className="flex-1 flex items-center justify-center gap-1.5 bg-rose-50 text-rose-600 py-2.5 rounded-2xl font-bold text-xs hover:bg-rose-100 transition cursor-pointer"
                    >
                      <XCircle size={15} /> {t("negotiations.reject", "Reject")}
                    </button>
                    <button
                      onClick={() => handleStatusChange(item.id, "Accepted")}
                      className="flex-1 flex items-center justify-center gap-1.5 bg-emerald-600 text-white py-2.5 rounded-2xl font-bold text-xs hover:bg-emerald-700 transition cursor-pointer shadow-xs"
                    >
                      <CheckCircle size={15} /> {t("negotiations.accept", "Accept")}
                    </button>
                  </div>
                ) : (
                  <div className="text-center pt-3 text-xs font-bold text-slate-400 border-t border-slate-100 uppercase tracking-wider">
                    {t("negotiations.action_completed", "Action Completed")} ({item.status})
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default FarmerNegotiations;