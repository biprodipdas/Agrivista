import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  Calendar,
  ShoppingBag,
  Truck,
  User,
  FileText,
  XCircle,
  ArrowRight,
} from "lucide-react";

import { getMyResaleOrders } from "@/services/resaleOrderService";

const getStep = (status) => {
  switch (status) {
    case "Pending":
      return 1;

    case "Confirmed":
      return 2;

    case "Packed":
      return 3;

    case "Dispatched":
      return 4;

    case "Delivered":
      return 5;

    default:
      return 1;
  }
};

const MyResaleOrders = () => {
  const [orders, setOrders] = useState([]);

  const loadOrders = async () => {
    try {
      const response = await getMyResaleOrders();
      setOrders(response.orders);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadOrders();
    const interval = setInterval(loadOrders, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50/50 py-8 sm:py-12 px-4 sm:px-6 lg:px-8 w-full">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8 sm:mb-10">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            My Resale Orders
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">
            Track all your resale purchases.
          </p>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 sm:p-16 border border-zinc-100 shadow-2xs text-center max-w-md mx-auto mt-12">
            <div className="w-16 h-16 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center mx-auto mb-5 border border-slate-100">
              <ShoppingBag size={28} />
            </div>
            <h2 className="text-xl font-bold text-slate-800">
              No Resale Orders
            </h2>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-2xl border border-zinc-100 shadow-2xs hover:shadow-xs transition-all duration-300 p-4 sm:p-6"
              >
                <div className="flex flex-col md:flex-row gap-5 sm:gap-6">
                  <div className="relative w-full md:w-40 h-44 md:h-40 shrink-0">
                    <img
                      src={order.image}
                      alt={order.name}
                      className="w-full h-full rounded-xl object-cover border border-slate-100"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div>
                        <h2 className="text-lg sm:text-xl font-bold text-slate-800 tracking-tight">
                          {order.name}
                        </h2>
                        <p className="text-xs font-semibold text-zinc-400 mt-0.5">
                          Order ID : <span className="text-slate-600">#{order.id}</span>
                        </p>
                      </div>

                      <div className="self-start sm:self-auto flex items-center gap-2">
                        <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 px-3 py-1.5 rounded-full text-xs font-bold tracking-wide inline-block">
                          {order.payment_status}
                        </span>

                        <span
                          className={`px-3 py-1.5 rounded-full text-xs font-bold tracking-wide inline-block ${
                            order.order_status === "Pending"
                              ? "bg-yellow-50 text-yellow-700 border border-yellow-200"
                              : order.order_status === "Confirmed"
                              ? "bg-blue-50 text-blue-700 border border-blue-200"
                              : order.order_status === "Packed"
                              ? "bg-orange-50 text-orange-700 border border-orange-200"
                              : order.order_status === "Dispatched"
                              ? "bg-indigo-50 text-indigo-700 border border-indigo-200"
                              : order.order_status === "Delivered"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : "bg-red-50 text-red-700 border border-red-200"
                          }`}
                        >
                          {order.order_status}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5 bg-slate-50/60 p-3 sm:p-4 rounded-xl border border-slate-100/50">
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                          <User size={12} /> Seller
                        </p>
                        <h3 className="font-bold text-slate-700 text-xs sm:text-sm truncate mt-1">
                          {order.seller_name}
                        </h3>
                      </div>

                      <div>
                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                          <Package size={12} /> Quantity
                        </p>
                        <h3 className="font-bold text-slate-700 text-xs sm:text-sm mt-1">
                          {order.quantity}
                        </h3>
                      </div>

                      <div>
                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                          ₹ Total
                        </p>
                        <h3 className="font-extrabold text-slate-800 text-xs sm:text-sm mt-1">
                          ₹{order.total_price}
                        </h3>
                      </div>

                      <div>
                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                          <Calendar size={12} /> Date
                        </p>
                        <h3 className="font-bold text-slate-700 text-xs sm:text-sm mt-1">
                          {new Date(order.created_at).toLocaleDateString()}
                        </h3>
                      </div>
                    </div>

                    {/* Courier Information Section */}
                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="bg-slate-50 rounded-lg p-3 border">
                        <p className="text-[11px] font-bold text-slate-400 uppercase">
                          Courier
                        </p>
                        <h4 className="font-bold text-slate-700">
                          {order.courier_name || "Not Assigned"}
                        </h4>
                      </div>

                      <div className="bg-slate-50 rounded-lg p-3 border">
                        <p className="text-[11px] font-bold text-slate-400 uppercase">
                          Tracking Number
                        </p>
                        <h4 className="font-bold text-slate-700 break-all">
                          {order.tracking_number || "--"}
                        </h4>
                      </div>

                      <div className="bg-slate-50 rounded-lg p-3 border">
                        <p className="text-[11px] font-bold text-slate-400 uppercase">
                          Estimated Delivery
                        </p>
                        <h4 className="font-bold text-slate-700">
                          {order.estimated_delivery
  ? new Date(order.estimated_delivery).toLocaleDateString()
  : "Within 5-7 Working Days"}
                        </h4>
                      </div>
                    </div>

                    {/* Timeline Section */}
                    <div className="mt-6 border-t border-slate-100 pt-5">
                      <div className="flex justify-between text-[10px] sm:text-xs font-bold tracking-tight">
                        <span
                          className={
                            getStep(order.order_status) >= 1
                              ? "text-emerald-600"
                              : "text-zinc-400"
                          }
                        >
                          Pending
                        </span>

                        <span
                          className={
                            getStep(order.order_status) >= 2
                              ? "text-emerald-600"
                              : "text-zinc-400"
                          }
                        >
                          Confirmed
                        </span>

                        <span
                          className={
                            getStep(order.order_status) >= 3
                              ? "text-emerald-600"
                              : "text-zinc-400"
                          }
                        >
                          Packed
                        </span>

                        <span
                          className={
                            getStep(order.order_status) >= 4
                              ? "text-emerald-600"
                              : "text-zinc-400"
                          }
                        >
                          Dispatched
                        </span>

                        <span
                          className={
                            getStep(order.order_status) >= 5
                              ? "text-emerald-600"
                              : "text-zinc-400"
                          }
                        >
                          Delivered
                        </span>
                      </div>

                      <div className="w-full h-2 rounded-full bg-slate-100 mt-2.5 overflow-hidden">
                        <div
                          className="bg-emerald-500 h-full rounded-full transition-all duration-500 shadow-xs"
                          style={{
                            width:
                              getStep(order.order_status) === 1
                                ? "10%"
                                : getStep(order.order_status) === 2
                                ? "30%"
                                : getStep(order.order_status) === 3
                                ? "55%"
                                : getStep(order.order_status) === 4
                                ? "80%"
                                : "100%",
                          }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mt-6 pt-4 border-t border-slate-100/60">
                      <Link
                        to={`/consumer/resale-orders/${order.id}`}
                        className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 border border-slate-200 px-4 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
                      >
                        Track Order <ArrowRight size={14} />
                      </Link>

                      <button className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-slate-800 transition">
                        <FileText size={14} /> Download Invoice
                      </button>

                      {order.order_status === "Pending" && (
                        <button className="w-full sm:w-auto sm:ml-auto inline-flex items-center justify-center gap-1.5 bg-red-50 text-red-600 border border-red-100 px-4 py-2 rounded-xl text-xs font-bold hover:bg-red-100 transition mt-2 sm:mt-0">
                          <XCircle size={14} /> Cancel Order
                        </button>
                      )}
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

export default MyResaleOrders;