import { useEffect, useState } from "react";
import api from "@/lib/api";
import { getBuyerContracts } from "@/services/contractService";
import BuyerSidebar from "@/components/buyer/BuyerSidebar";
import { Menu } from "lucide-react";
import { useTranslation } from "react-i18next"; 

const statusBadge = (status) => {
  const key = String(status || "").toLowerCase();

  if (key.includes("pending"))
    return "bg-amber-50 text-amber-700 border-amber-100";

  if (key.includes("accepted"))
    return "bg-blue-50 text-blue-700 border-blue-100";

  if (key.includes("token_paid"))
    return "bg-violet-50 text-violet-700 border-violet-100";

  if (key.includes("growing"))
    return "bg-teal-50 text-teal-700 border-teal-100";

  if (key.includes("harvest_ready"))
    return "bg-emerald-50 text-emerald-700 border-emerald-100";

  if (key.includes("completed"))
    return "bg-slate-50 text-slate-700 border-slate-100";

  return "bg-slate-50 text-slate-600 border-slate-100";
};

const BuyerMyContracts = () => {
  const { t } = useTranslation(); 

  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    loadContracts();
  }, []);

  const loadContracts = async () => {
    try {
      const data = await getBuyerContracts();
      setContracts(data || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  /*
  =========================================
  Razorpay Payment
  =========================================
  */
  const payContract = async (contractId, paymentStage) => {
    try {
      const token = localStorage.getItem("token");
      const response = await api.post(
        "/payments/contract",
        {
          contractId,
          paymentStage,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const order = response.data.order;

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        order_id: order.id,
        name: "AgriVista",
        description:
          paymentStage === "token"
            ? t("token_payment", "Token Payment")
            : t("remaining_payment", "Remaining Payment"),
        handler: async function (payment) {
          await api.post(
            "/payments/contract/verify",
            {
              razorpay_order_id: payment.razorpay_order_id,
              razorpay_payment_id: payment.razorpay_payment_id,
              razorpay_signature: payment.razorpay_signature,
              contractId,
              paymentStage,
            },
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          alert(t("payment_successful", "Payment Successful"));
          loadContracts();
        },
        theme: {
          color: "#16a34a",
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.log(error);
      alert(t("payment_failed", "Payment Failed"));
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
                {t("my_contracts_title", "My Contracts")}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5 font-medium">
                {t(
                  "my_contracts_subtitle",
                  "Track your contract and make payments."
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Loading and Contract List Rendering */}
        {loading ? (
          <div className="py-20 text-center text-sm font-medium text-slate-500">
            {t("loading_contracts", "Loading Contracts...")}
          </div>
        ) : contracts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-8 sm:p-12 text-center text-sm font-semibold text-slate-400 max-w-xl mx-auto mt-6">
            {t("no_contracts_found", "No Contracts Found")}
          </div>
        ) : (
          <div className="grid gap-4 sm:gap-6 grid-cols-1 lg:grid-cols-2 max-w-7xl">
            {contracts.map((contract) => (
              <div
                key={contract.id}
                className="bg-white rounded-2xl border border-slate-100 p-5 sm:p-6 shadow-xs flex flex-col justify-between hover:border-slate-200/80 transition duration-200"
              >
                <div>
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-3 pb-4 border-b border-slate-50">
                    <div>
                      <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                        {contract.product_name}
                      </h2>
                      <p className="text-xs sm:text-sm font-semibold text-slate-400 mt-0.5">
                        {t("farmer", "Farmer")}: {contract.farmer_name}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider border shrink-0 ${statusBadge(
                        contract.status
                      )}`}
                    >
                      {t(
                        `contract_status_${contract.status?.toLowerCase()}`,
                        contract.status
                      )}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-x-4 gap-y-3 pt-4">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        {t("quantity", "Quantity")}
                      </p>
                      <p className="text-sm sm:text-base font-bold text-slate-800">
                        {contract.quantity}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        {t("total_agreed_price", "Total Agreed Price")}
                      </p>
                      <p className="text-sm sm:text-base font-black text-slate-950">
                        ₹{contract.agreed_price}
                      </p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        {t("token_amount", "Token Amount")}
                      </p>
                      <p className="text-sm sm:text-base font-bold text-violet-600">
                        ₹{contract.token_amount}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Conditional Payment Actions */}
                {(contract.status === "accepted" ||
                  contract.status === "harvest_ready") && (
                  <div className="pt-4 mt-4 border-t border-slate-50">
                    {contract.status === "accepted" && (
                      <button
                        onClick={() => payContract(contract.id, "token")}
                        className="w-full bg-violet-600 hover:bg-violet-700 text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl shadow-xs transition cursor-pointer"
                      >
                        {t("pay_token", "Pay Token")}
                      </button>
                    )}

                    {contract.status === "harvest_ready" && (
                      <button
                        onClick={() => payContract(contract.id, "final")}
                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl shadow-xs transition cursor-pointer"
                      >
                        {t("pay_remaining_amount", "Pay Remaining Amount")}
                      </button>
                    )}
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

export default BuyerMyContracts;