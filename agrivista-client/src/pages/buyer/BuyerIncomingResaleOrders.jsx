import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next"; 

import {
  Search,
  Filter,
  User,
  Package,
  Calendar,
  ArrowRight,
  IndianRupee,
} from "lucide-react";

import { getBuyerResaleOrders } from "@/services/resaleOrderService";

const BuyerIncomingResaleOrders = () => {
  const { t } = useTranslation(); 

  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const loadOrders = async () => {
    try {
      const data = await getBuyerResaleOrders();

      const list = data.orders || [];

      setOrders(list);
      setFilteredOrders(list);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  useEffect(() => {
    let temp = [...orders];

    if (statusFilter !== "All") {
      temp = temp.filter(
        (order) => order.order_status === statusFilter
      );
    }

    if (search.trim() !== "") {
      temp = temp.filter((order) => {
        return (
          order.id.toString().includes(search) ||
          order.consumer_name
            ?.toLowerCase()
            .includes(search.toLowerCase()) ||
          order.name
            ?.toLowerCase()
            .includes(search.toLowerCase())
        );
      });
    }

    setFilteredOrders(temp);
  }, [orders, search, statusFilter]);

  return (
    <div className="min-h-screen bg-[#f8fafc] p-8 font-sans text-slate-800">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            {t("incoming_resale_orders_title", "Incoming Resale Orders")}
          </h1>
          <p className="text-slate-400 text-sm font-medium mt-1">
            {t("incoming_resale_orders_subtitle", "Manage all customer resale purchases.")}
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.015)] mb-8">
          <div className="grid md:grid-cols-2 gap-4">

            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-3.5 text-slate-400"
              />
              <input
                type="text"
                placeholder={t("search_placeholder", "Search Order / Consumer / Product")}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-11 pr-4 py-2.5 text-sm outline-none focus:bg-white focus:border-emerald-500 transition"
              />
            </div>

            <div className="relative">
              <Filter
                size={18}
                className="absolute left-4 top-3.5 text-slate-400"
              />
              <select
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-11 pr-4 py-2.5 text-sm outline-none focus:bg-white focus:border-emerald-500 transition cursor-pointer text-slate-600 font-medium"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">{t("status_all", "All")}</option>
                <option value="Pending">{t("status_pending", "Pending")}</option>
                <option value="Confirmed">{t("status_confirmed", "Confirmed")}</option>
                <option value="Packed">{t("status_packed", "Packed")}</option>
                <option value="Shipped">{t("status_shipped", "Shipped")}</option>
                <option value="Delivered">{t("status_delivered", "Delivered")}</option>
                <option value="Cancelled">{t("status_cancelled", "Cancelled")}</option>
              </select>
            </div>

          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-6">

          {filteredOrders.length === 0 ? (

            <div className="bg-white rounded-3xl border border-slate-100 p-12 text-center shadow-[0_8px_30px_rgb(0,0,0,0.015)]">
              <Package
                size={54}
                className="mx-auto text-slate-200 stroke-[1.5]"
              />
              <h2 className="mt-4 text-lg font-bold text-slate-700">
                {t("no_incoming_orders", "No Incoming Orders Found")}
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                {t("no_orders_matching", "There are no orders matching your current search or filter.")}
              </p>
            </div>

          ) : (

            filteredOrders.map((order) => (

              <div
                key={order.id}
                className="bg-white border border-slate-100/90 rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.015)] hover:shadow-[0_15px_35px_rgba(0,0,0,0.03)] transition-all duration-300"
              >

                <div className="flex flex-col md:flex-row gap-6 items-start">

                  {/* Product Image */}
                  <img
                    src={order.image}
                    alt={order.name}
                    className="w-32 h-32 rounded-2xl object-cover bg-slate-100 flex-shrink-0"
                  />

                  <div className="flex-1 w-full">

                    {/* Title & Payment Status */}
                    <div className="flex justify-between items-start">
                      <div>
                        <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                          {order.name}
                        </h2>
                        <p className="text-xs font-bold text-slate-400 mt-0.5">
                          {t("order_id", "Order")} #{order.id}
                        </p>
                      </div>

                      <span
                        className={`px-3.5 py-1 rounded-full text-xs font-extrabold ${
                          order.payment_status === "Paid"
                            ? "bg-emerald-100/80 text-emerald-700"
                            : "bg-amber-100/80 text-amber-700"
                        }`}
                      >
                        {order.payment_status === "Paid"
                          ? t("paid", "Paid")
                          : order.payment_status === "Pending"
                          ? t("payment_pending", "Pending")
                          : order.payment_status}
                      </span>
                    </div>

                    {/* Details Strip */}
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 bg-slate-50/80 border border-slate-100/60 rounded-2xl p-4 mt-4">

                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                          <User size={13} className="text-slate-400" />
                          {t("consumer", "Consumer")}
                        </p>
                        <h3 className="font-extrabold text-slate-800 text-sm mt-1">
                          {order.consumer_name}
                        </h3>
                      </div>

                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          {t("quantity", "Quantity")}
                        </p>
                        <h3 className="font-extrabold text-slate-800 text-sm mt-1">
                          {order.quantity}
                        </h3>
                      </div>

                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-0.5">
                          <IndianRupee size={12} className="text-slate-400" />
                          {t("total", "Total")}
                        </p>
                        <h3 className="font-extrabold text-emerald-600 text-sm mt-1">
                          ₹{order.total_price}
                        </h3>
                      </div>

                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          {t("status", "Status")}
                        </p>
                        <h3 className="font-extrabold text-slate-800 text-sm mt-1">
                          {t(`status_${order.order_status?.toLowerCase()}`, order.order_status)}
                        </h3>
                      </div>

                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                          <Calendar size={13} className="text-slate-400" />
                          {t("date", "Date")}
                        </p>
                        <h3 className="font-extrabold text-slate-800 text-sm mt-1">
                          {new Date(order.created_at).toLocaleDateString()}
                        </h3>
                      </div>

                    </div>

                    {/* Action Button */}
                    <div className="flex justify-end mt-4">
                      <Link
                        to={`/buyer/resale-orders/${order.id}`}
                        className="bg-slate-900 hover:bg-emerald-600 text-white text-xs font-bold px-5 py-2.5 rounded-xl flex items-center gap-2 transition duration-200 active:scale-95 shadow-sm"
                      >
                        {t("view_details", "View Details")}
                        <ArrowRight size={14} />
                      </Link>
                    </div>

                  </div>

                </div>

              </div>

            ))

          )}

        </div>

      </div>

    </div>
  );
};

export default BuyerIncomingResaleOrders;