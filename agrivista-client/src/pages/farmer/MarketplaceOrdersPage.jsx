import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import FarmerSidebar from "@/components/farmer/FarmerSidebar";
import {
  getFarmerMarketplaceOrders,
  updateMarketplaceOrderStatus,
  updateMarketplaceTracking,
} from "@/services/orderService";
import { Menu } from "lucide-react";

const MarketplaceOrdersPage = () => {
  const { t } = useTranslation();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [trackingData, setTrackingData] = useState({});

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const data = await getFarmerMarketplaceOrders();
      setOrders(data);
      const tracking = {};

      data.forEach((item) => {
        tracking[item.id] = {
          tracking_number: item.tracking_number || "",
          courier_name: item.courier_name || "",
          estimated_delivery: item.estimated_delivery
            ? item.estimated_delivery.split("T")[0]
            : "",
        };
      });

      setTrackingData(tracking);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateMarketplaceOrderStatus(id, status);

      setOrders((prev) =>
        prev.map((order) =>
          order.id === id
            ? {
                ...order,
                status,
              }
            : order
        )
      );
    } catch (error) {
      console.log(error);
      alert(t("Status Update Failed"));
    }
  };

  const handleTrackingSave = async (id) => {
    try {
      const payload = trackingData[id];

      if (!payload) {
        return alert(t("Enter Tracking Information"));
      }

      await updateMarketplaceTracking(id, payload);

      alert(t("Tracking Updated Successfully"));

      loadOrders();
    } catch (error) {
      console.log(error);

      alert(t("Tracking Update Failed"));
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50/60 w-full">
        <div className="text-sm font-medium text-slate-500">
          {t("Loading...")}
        </div>
      </div>
    );
  }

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

      <div className="flex-1 p-4 sm:p-6 md:p-8 lg:p-10 w-full overflow-x-hidden">
        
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
                {t("Marketplace Orders")}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5 font-medium">
                {t("Track marketplace purchases, update dispatch lifecycles, and monitor payment updates.")}
              </p>
            </div>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-slate-200 p-10 text-center text-sm font-medium text-slate-400 max-w-4xl mx-auto">
            {t("No Marketplace Orders")}
          </div>
        ) : (
          <div className="space-y-4 md:space-y-6 max-w-4xl mx-auto">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-2xl border border-slate-100 shadow-xs p-4 sm:p-6"
              >
                <div className="flex flex-col lg:flex-row gap-5 lg:items-start">
                  
                  {/* Product Image */}
                  <div className="flex justify-center sm:justify-start shrink-0">
                    <img
                      src={order.product_image}
                      alt=""
                      className="w-full h-48 sm:w-32 sm:h-32 rounded-xl object-cover"
                    />
                  </div>

                  {/* Order Specifications Body */}
                  <div className="flex-1 space-y-1">
                    <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                      {order.product_name}
                    </h2>

                    <div className="text-xs sm:text-sm font-medium text-slate-500 space-y-1 pt-1">
                      <p>
                        {t("Consumer")}:{" "}
                        <span className="text-slate-800 font-semibold ml-1">
                          {order.consumer_name}
                        </span>
                      </p>
                      <p className="break-all">
                        {t("Email")}:{" "}
                        <span className="text-slate-800 font-semibold ml-1">
                          {order.consumer_email}
                        </span>
                      </p>
                      <p>
                        {t("Quantity")}:{" "}
                        <span className="text-slate-800 font-semibold ml-1">
                          {order.quantity}
                        </span>
                      </p>
                      <p>
                        {t("Total")}:{" "}
                        <span className="text-slate-900 font-bold ml-1">
                          ₹{order.total_price}
                        </span>
                      </p>
                      <p>
                        {t("Payment")}:{" "}
                        <span className="text-emerald-600 font-bold ml-1 capitalize">
                          {t(order.payment_status)}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Order Flow Controller Action Panel */}
                  <div className="w-full lg:w-64 pt-4 lg:pt-0 border-t border-slate-100 lg:border-t-0 flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-start justify-between lg:justify-start gap-4">
                    <div className="w-full sm:max-w-[240px] lg:max-w-none">
                      <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        {t("Order Status")}
                      </h3>

                      <select
                        value={order.status}
                        onChange={(e) =>
                          handleStatusChange(order.id, e.target.value)
                        }
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs sm:text-sm font-semibold text-slate-800 focus:outline-hidden focus:border-emerald-500 focus:bg-white transition cursor-pointer"
                      >
                        <option value="Pending">{t("Pending")}</option>
                        <option value="Processing">{t("Processing")}</option>
                        <option value="Shipped">{t("Shipped")}</option>
                        <option value="Delivered">{t("Delivered")}</option>
                      </select>
                    </div>

                    <div className="w-full space-y-3 mt-4">
                      <input
                        type="text"
                        placeholder={t("Tracking Number")}
                        className="w-full border border-slate-200 rounded-xl p-3 text-sm"
                        value={trackingData[order.id]?.tracking_number || ""}
                        onChange={(e) =>
                          setTrackingData((prev) => ({
                            ...prev,
                            [order.id]: {
                              ...prev[order.id],
                              tracking_number: e.target.value,
                            },
                          }))
                        }
                      />

                      <input
                        type="text"
                        placeholder={t("Courier Name")}
                        className="w-full border border-slate-200 rounded-xl p-3 text-sm"
                        value={trackingData[order.id]?.courier_name || ""}
                        onChange={(e) =>
                          setTrackingData((prev) => ({
                            ...prev,
                            [order.id]: {
                              ...prev[order.id],
                              courier_name: e.target.value,
                            },
                          }))
                        }
                      />

                      <input
                        type="date"
                        className="w-full border border-slate-200 rounded-xl p-3 text-sm"
                        value={trackingData[order.id]?.estimated_delivery || ""}
                        onChange={(e) =>
                          setTrackingData((prev) => ({
                            ...prev,
                            [order.id]: {
                              ...prev[order.id],
                              estimated_delivery: e.target.value,
                            },
                          }))
                        }
                      />

                      <button
                        onClick={() => handleTrackingSave(order.id)}
                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl py-3 font-semibold transition cursor-pointer"
                      >
                        {t("Save Tracking")}
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5 self-start sm:self-center lg:self-start sm:mt-6 lg:mt-5">
                      <span className="text-xs sm:text-sm font-medium text-slate-400">
                        {t("Current")}:
                      </span>

                      <span
                        className={`
                          ml-1 px-3 py-1 rounded-full text-xs font-bold tracking-wide text-white shadow-3xs

                          ${
                            order.status === "Pending"
                              ? "bg-amber-500"
                              : order.status === "Processing"
                              ? "bg-blue-500"
                              : order.status === "Shipped"
                              ? "bg-purple-500"
                              : "bg-emerald-600"
                          }
                        `}
                      >
                        {t(order.status)}
                      </span>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default MarketplaceOrdersPage;