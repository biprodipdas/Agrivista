import { useEffect, useState } from "react";
import { getProducts } from "@/services/productService";
import { sendNegotiationOffer } from "@/services/negotiationService";
import BuyerSidebar from "@/components/buyer/BuyerSidebar";
import { Link } from "react-router-dom";
import { Menu, User, Handshake, CheckCircle2, AlertCircle } from "lucide-react";
import { useTranslation } from "react-i18next"; 

const BuyerAvailableProducts = () => {

  const { t } = useTranslation(); 

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Modals Data State
  const [selectedFarmer, setSelectedFarmer] = useState(null);
  const [negotiateProduct, setNegotiateProduct] = useState(null);

  // Form Field State for Negotiation
  const [proposedPrice, setProposedPrice] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", msg: "" });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // --- NEGOTIATION SUBMIT HANDLER ---
  const handleNegotiationSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback({ type: "", msg: "" });

    try {
      const payload = {
        product_id: negotiateProduct.id,
        farmer_id: negotiateProduct.farmer_id,
        original_price: negotiateProduct.price,
        proposed_price: Number(proposedPrice),
        quantity: Number(quantity),
        message: message,
      };

      const res = await sendNegotiationOffer(payload);

      if (res.success) {
        setFeedback({ type: "success", msg: "Negotiation offer sent successfully!" });
        setTimeout(() => {
          setNegotiateProduct(null);
          resetForm();
        }, 1500);
      }
    } catch (err) {
      setFeedback({ type: "error", msg: err || "Something went wrong!" });
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setProposedPrice("");
    setQuantity(1);
    setMessage("");
    setFeedback({ type: "", msg: "" });
  };

  return (
    <div className="flex min-h-screen bg-slate-50/60 w-full relative">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 transform ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} md:relative md:translate-x-0 transition-transform duration-300 bg-white`}>
        <BuyerSidebar />
      </div>

      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black/20 z-40 md:hidden" onClick={() => setIsSidebarOpen(false)} />
      )}

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-6 md:p-8 lg:p-10 w-full overflow-x-hidden">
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
                {t("available_products_title", "Available Products")}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5 font-medium">
                {t("available_products_subtitle", "Browse available farmer products and start a contract from any listing.")}
              </p>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="py-20 text-center text-sm font-medium text-slate-500">
            {t("loading_products", "Loading products...")}
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-8 sm:p-12 text-center text-sm font-semibold text-slate-400 max-w-xl mx-auto mt-6">
            {t("no_products", "No products are available right now.")}
          </div>
        ) : (
          <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl">
            {products.map((product) => (
              <div key={product.id} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-xs flex flex-col justify-between hover:border-slate-200/80 transition-all duration-200">
                <div className="mb-4">
                  <p className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">{product.name}</p>
                  <p className="text-xs sm:text-sm font-medium text-slate-400 mt-0.5">{product.farmer_name}</p>
                </div>

                {/* Farmer Details & Negotiate Buttons */}
                <div className="flex items-center gap-2 mb-4 pt-2">
                  <button
                    onClick={() => setSelectedFarmer(product)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg border border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-700 hover:bg-slate-100 transition"
                  >
                    <User size={14} /> Farmer Details
                  </button>

                  <button
                    onClick={() => {
                      setNegotiateProduct(product);
                      resetForm();
                    }}
                    className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg border border-amber-200 bg-amber-50 text-[11px] font-bold text-amber-800 hover:bg-amber-100 transition"
                  >
                    <Handshake size={14} /> Negotiate
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{t("price", "Price")}</p>
                    <p className="text-lg sm:text-xl font-black text-slate-950 tracking-tight">₹{product.price}</p>
                  </div>
                  <Link
                    to={`/product/${product.id}`}
                    className="rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-emerald-700 transition"
                  >
                    {t("create_contract", "Create Contract")}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* ==================== FARMER DETAILS MODAL ==================== */}
      {selectedFarmer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-slate-100">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <User className="text-emerald-600" size={18} /> Farmer Profile
              </h3>
              <button onClick={() => setSelectedFarmer(null)} className="text-slate-400 hover:text-slate-600 font-bold">✕</button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="p-3 bg-slate-50 rounded-xl">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Farmer Name</p>
                <p className="font-bold text-slate-800">{selectedFarmer.farmer_name || "N/A"}</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-slate-50 rounded-xl">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Phone</p>
                  <p className="font-bold text-slate-800">{selectedFarmer.farmer_phone || "N/A"}</p>
                </div>

              </div>

              <div className="p-3 bg-slate-50 rounded-xl">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Farm Location</p>
               <p className="font-bold text-slate-800">
  {selectedFarmer?.farmer_address || selectedFarmer?.location || selectedFarmer?.address || "Not specified"}
</p>
              </div>

  
            </div>

            <button onClick={() => setSelectedFarmer(null)} className="mt-6 w-full rounded-xl bg-slate-900 py-2.5 text-xs font-bold text-white hover:bg-slate-800 transition">
              Close
            </button>
          </div>
        </div>
      )}

      {/* ==================== NEGOTIATION MODAL (API LINKED) ==================== */}
      {negotiateProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-slate-100">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Handshake className="text-amber-600" size={18} /> Price Negotiation
              </h3>
              <button onClick={() => setNegotiateProduct(null)} className="text-slate-400 hover:text-slate-600 font-bold">✕</button>
            </div>

            <div className="mb-4 bg-amber-50/50 border border-amber-100 p-3 rounded-xl">
              <p className="text-xs text-slate-500">Product: <span className="font-bold text-slate-800">{negotiateProduct.name}</span></p>
              <p className="text-xs text-slate-500 mt-0.5">Original Price: <span className="font-bold text-emerald-600">₹{negotiateProduct.price}</span></p>
            </div>

            {feedback.msg && (
              <div className={`mb-4 p-3 rounded-xl text-xs font-semibold flex items-center gap-2 ${feedback.type === "success" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-red-50 text-red-700 border border-red-200"}`}>
                {feedback.type === "success" ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                {feedback.msg}
              </div>
            )}

            <form onSubmit={handleNegotiationSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Proposed Price (₹)</label>
                  <input
                    type="number"
                    required
                    value={proposedPrice}
                    onChange={(e) => setProposedPrice(e.target.value)}
                    placeholder="e.g. 45"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Quantity</label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Message for Farmer</label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Explain why you are offering this price..."
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-emerald-500"
                ></textarea>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setNegotiateProduct(null)}
                  className="flex-1 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 rounded-xl bg-amber-500 py-2.5 text-xs font-bold text-white hover:bg-amber-600 transition disabled:opacity-50"
                >
                  {submitting ? "Sending..." : "Send Offer"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BuyerAvailableProducts;