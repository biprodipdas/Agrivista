import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { getFarmerNegotiations, updateNegotiationStatus } from "@/services/negotiationService";
import FarmerSidebar from "@/components/farmer/FarmerSidebar";
import { Handshake, CheckCircle, XCircle, MessageSquare, Phone } from "lucide-react";

const FarmerNegotiations = () => {
  const { t } = useTranslation();
  const [negotiations, setNegotiations] = useState([]);
  const [loading, setLoading] = useState(true);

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
    <div className="flex min-h-screen bg-slate-50">
      <FarmerSidebar />
      <main className="flex-1 p-6 md:p-10">
        <h1 className="text-2xl font-extrabold text-slate-900 mb-2 flex items-center gap-2">
          <Handshake className="text-amber-500" /> 
          {t("negotiations.title", "Negotiation Offers Received")}
        </h1>
        <p className="text-xs text-slate-500 mb-6">
          {t("negotiations.subtitle", "Review price offers sent by buyers and accept or reject them.")}
        </p>

        {loading ? (
          <p className="text-sm text-slate-500">
            {t("negotiations.loading", "Loading offers...")}
          </p>
        ) : negotiations.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 text-slate-400">
            {t("negotiations.no_offers", "No negotiation offers received yet.")}
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {negotiations.map((item) => (
              <div key={item.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                      {t("negotiations.product", "Product")}: {item.product_name}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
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

                  <div className="space-y-1 text-sm mb-4">
                    <p className="font-bold text-slate-800">
                      {t("negotiations.buyer", "Buyer")}: {item.buyer_name}
                    </p>
                    <p className="text-xs text-slate-500 flex items-center gap-1">
                      <Phone size={12} /> {item.buyer_phone || "N/A"}
                    </p>
                    <div className="pt-2 border-t border-slate-100 mt-2">
                      <p className="text-xs text-slate-400">
                        {t("negotiations.original_price", "Original Price")}: ₹{item.original_price}
                      </p>
                      <p className="text-base font-extrabold text-amber-600">
                        {t("negotiations.offered_price", "Offered Price")}: ₹{item.proposed_price}
                      </p>
                      <p className="text-xs text-slate-600">
                        {t("negotiations.quantity", "Quantity")}: {item.quantity}
                      </p>
                    </div>

                    {item.message && (
                      <div className="mt-3 p-2 bg-slate-50 rounded-xl text-xs text-slate-600 flex items-start gap-1.5">
                        <MessageSquare size={14} className="mt-0.5 shrink-0 text-slate-400" />
                        <span>"{item.message}"</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                {item.status === "Pending" ? (
                  <div className="flex gap-2 pt-3 border-t border-slate-100">
                    <button
                      onClick={() => handleStatusChange(item.id, "Rejected")}
                      className="flex-1 flex items-center justify-center gap-1 bg-red-50 text-red-600 py-2 rounded-xl font-bold text-xs hover:bg-red-100 transition"
                    >
                      <XCircle size={14} /> {t("negotiations.reject", "Reject")}
                    </button>
                    <button
                      onClick={() => handleStatusChange(item.id, "Accepted")}
                      className="flex-1 flex items-center justify-center gap-1 bg-emerald-600 text-white py-2 rounded-xl font-bold text-xs hover:bg-emerald-700 transition"
                    >
                      <CheckCircle size={14} /> {t("negotiations.accept", "Accept")}
                    </button>
                  </div>
                ) : (
                  <div className="text-center pt-2 text-xs font-semibold text-slate-400 border-t border-slate-100">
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