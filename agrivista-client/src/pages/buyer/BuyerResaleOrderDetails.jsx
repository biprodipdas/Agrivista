import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next"; // 🌐 Translation Hook

import {
  Package,
  User,
  MapPin,
  Calendar,
  Truck,
  CheckCircle,
  ArrowLeft,
  Loader2,
  XCircle,
  Clock,
  IndianRupee,
} from "lucide-react";

import {
  getBuyerResaleOrderDetails,
  updateResaleOrderStatus,
  dispatchResaleOrder,
} from "@/services/resaleOrderService";

const BuyerResaleOrderDetails = () => {
  const { t } = useTranslation(); // 🌐 translation function
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);

  // Modal & Dispatch States
  const [showDispatchModal, setShowDispatchModal] = useState(false);
  const [courierName, setCourierName] = useState("");
  const [trackingNumber, setTrackingNumber] = useState("");
  const [estimatedDelivery, setEstimatedDelivery] = useState("");

  const loadOrder = async () => {
    try {
      const data = await getBuyerResaleOrderDetails(id);
      setOrder(data.order);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadOrder();
  }, [id]);

  const updateStatus = async (status) => {
    try {
      await updateResaleOrderStatus(order.id, status);
      loadOrder();
    } catch (err) {
      console.log(err);
    }
  };

  const handleDispatch = async () => {
    try {
      await dispatchResaleOrder(order.id, {
        courier_name: courierName,
        tracking_number: trackingNumber,
        estimated_delivery: estimatedDelivery,
      });
      setShowDispatchModal(false);
      loadOrder();
    } catch (err) {
      console.log(err);
      alert(t("dispatch_failed", "Dispatch Failed"));
    }
  };

  if (!order) {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex justify-center items-center gap-2">
        <Loader2 className="animate-spin text-emerald-600" size={28} />
        <span className="text-slate-400 font-medium">
          {t("loading_order_details", "Loading Order Details...")}
        </span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] p-6 md:p-10 font-sans text-slate-800">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-slate-500 font-bold hover:text-slate-900 transition cursor-pointer"
        >
          <ArrowLeft size={18} /> {t("back_to_resale_orders", "Back to Resale Orders")}
        </button>

        {/* Order Main Details Card */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.015)]">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Image */}
            <img
              src={order.image}
              alt={order.name}
              className="w-full md:w-64 h-64 rounded-2xl object-cover bg-slate-100 flex-shrink-0"
            />

            {/* Content */}
            <div className="flex-1 w-full">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                    {order.name}
                  </h1>
                  <p className="text-sm font-bold text-slate-400 mt-1">
                    {t("order_id_prefix", "Order #")}{order.id}
                  </p>
                </div>

                {/* Main Status Badge */}
                <span className="px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider bg-emerald-50 text-emerald-600 border border-emerald-100">
                  {order.order_status}
                </span>
              </div>

              {/* Information Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 bg-slate-50/80 border border-slate-100/80 rounded-2xl p-6 mt-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-1">
                    <User size={14} className="text-slate-400" />
                    {t("consumer", "Consumer")}
                  </p>
                  <h3 className="font-extrabold text-slate-800 text-base">
                    {order.consumer_name}
                  </h3>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-1">
                    <Package size={14} className="text-slate-400" />
                    {t("quantity", "Quantity")}
                  </p>
                  <h3 className="font-extrabold text-slate-800 text-base">
                    {order.quantity} {order.unit}
                  </h3>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-1">
                    <IndianRupee size={14} className="text-slate-400" />
                    {t("total", "Total")}
                  </p>
                  <h3 className="font-extrabold text-emerald-600 text-base">
                    ₹{order.total_price}
                  </h3>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-1">
                    <Clock size={14} className="text-slate-400" />
                    {t("payment", "Payment")}
                  </p>
                  <h3 className="font-extrabold text-slate-800 text-base">
                    {order.payment_status}
                  </h3>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-1">
                    <MapPin size={14} className="text-slate-400" />
                    {t("location", "Location")}
                  </p>
                  <h3 className="font-extrabold text-slate-800 text-base line-clamp-1">
                    {order.location}
                  </h3>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-1">
                    <Calendar size={14} className="text-slate-400" />
                    {t("ordered_date", "Ordered Date")}
                  </p>
                  <h3 className="font-extrabold text-slate-800 text-base">
                    {new Date(order.created_at).toLocaleDateString()}
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Order Actions Card */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.015)]">
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight mb-2">
            {t("order_actions_title", "Order Actions")}
          </h2>
          <p className="text-xs text-slate-400 font-medium mb-6">
            {t(
              "order_actions_subtitle",
              "Update customer resale order status dynamically."
            )}
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => updateStatus("Confirmed")}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-5 py-3 rounded-2xl transition duration-200 active:scale-95 shadow-sm cursor-pointer"
            >
              {t("confirm", "Confirm")}
            </button>

            <button
              onClick={() => updateStatus("Packed")}
              className="bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs px-5 py-3 rounded-2xl transition duration-200 active:scale-95 shadow-sm cursor-pointer"
            >
              {t("pack", "Pack")}
            </button>

            {/* Styled Dispatch Button */}
            <button
              onClick={() => setShowDispatchModal(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-5 py-3 rounded-2xl transition duration-200 active:scale-95 shadow-sm flex items-center gap-2 cursor-pointer"
            >
              <Truck size={16} />
              {t("dispatch", "Dispatch")}
            </button>

            <button
              onClick={() => updateStatus("Delivered")}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-3 rounded-2xl transition duration-200 active:scale-95 shadow-sm flex items-center gap-2 cursor-pointer"
            >
              <CheckCircle size={16} />
              {t("delivered", "Delivered")}
            </button>

            <button
              onClick={() => updateStatus("Cancelled")}
              className="bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-xs px-5 py-3 rounded-2xl transition duration-200 active:scale-95 border border-rose-200 flex items-center gap-2 cursor-pointer"
            >
              <XCircle size={16} />
              {t("cancel_order", "Cancel Order")}
            </button>
          </div>
        </div>
      </div>

      {/* Styled Dispatch Modal */}
      {showDispatchModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white p-6 md:p-8 rounded-3xl w-full max-w-md shadow-2xl border border-slate-100 space-y-5">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
                {t("dispatch_order_title", "Dispatch Order")}
              </h2>
              <p className="text-xs text-slate-400 font-medium mt-1">
                {t(
                  "dispatch_order_subtitle",
                  "Enter shipping details to update the shipment status."
                )}
              </p>
            </div>

            <div className="space-y-3">
              <input
                type="text"
                placeholder={t("courier_name_placeholder", "Courier Name")}
                className="w-full text-sm font-medium border border-slate-200 rounded-xl p-3 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                value={courierName}
                onChange={(e) => setCourierName(e.target.value)}
              />
              <input
                type="text"
                placeholder={t("tracking_number_placeholder", "Tracking Number")}
                className="w-full text-sm font-medium border border-slate-200 rounded-xl p-3 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
              />
              <input
                type="date"
                className="w-full text-sm font-medium border border-slate-200 rounded-xl p-3 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition text-slate-700"
                value={estimatedDelivery}
                onChange={(e) => setEstimatedDelivery(e.target.value)}
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setShowDispatchModal(false)}
                className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 transition cursor-pointer"
              >
                {t("cancel", "Cancel")}
              </button>
              <button
                onClick={handleDispatch}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition active:scale-95 shadow-sm cursor-pointer"
              >
                {t("dispatch", "Dispatch")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BuyerResaleOrderDetails;