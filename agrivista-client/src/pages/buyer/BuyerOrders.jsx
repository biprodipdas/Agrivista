import { useEffect, useState } from "react";
import { getBuyerOrders } from "@/services/orderService";
import { format } from "date-fns";

const statusColor = (status) => {
  if (!status) return "bg-gray-200 text-gray-800";
  const s = status.toLowerCase();
  if (s.includes("pending")) return "bg-amber-100 text-amber-800";
  if (s.includes("deliv")) return "bg-emerald-100 text-emerald-800";
  if (s.includes("cancel") || s.includes("rejected")) return "bg-red-100 text-red-800";
  return "bg-slate-100 text-slate-800";
};

const BuyerOrders = () => {
  const [orders, setOrders] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  useEffect(() => {
    if (statusFilter === "all") setFiltered(orders);
    else setFiltered(orders.filter((o) => o.status === statusFilter));
  }, [orders, statusFilter]);

  const loadOrders = async () => {
    try {
      const data = await getBuyerOrders();
      setOrders(data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">My Orders</h1>
        <div className="flex items-center gap-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border px-3 py-2"
          >
            <option value="all">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center">Loading...</div>
      ) : filtered.length === 0 ? (
        <div className="py-12 text-center text-slate-600">No orders found.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((order) => (
            <div key={order.id} className="bg-white rounded-2xl shadow p-4 flex flex-col">
              <div className="flex items-start gap-4">
                <img src={order.product_image || '/src/assets/icon/placeholder.png'} alt={order.product_name} className="h-20 w-20 rounded-lg object-cover" />
                <div className="flex-1">
                  <h2 className="text-lg font-semibold">{order.product_name}</h2>
                  <p className="text-sm text-slate-500">Farmer: {order.farmer_name}</p>
                  <p className="text-sm text-slate-400">{order.quantity} unit(s) • ₹{order.total_price}</p>
                </div>
                <div className={`text-xs px-2 py-1 rounded-full ${statusColor(order.status)}`}>{order.status}</div>
              </div>

              <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
                <span>Ordered: {format(new Date(order.created_at), 'dd MMM yyyy')}</span>
                <button className="text-emerald-600 font-semibold">Details</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BuyerOrders;
