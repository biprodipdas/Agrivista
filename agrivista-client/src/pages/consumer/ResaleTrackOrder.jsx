import { useEffect, useState } from "react";
import jsPDF from "jspdf";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Truck,
  MapPin,
  Calendar,
  Download,
  Star,
  Phone,
} from "lucide-react";
import { getResaleOrderDetails } from "@/services/resaleOrderService";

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

const ResaleTrackOrder = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [rating, setRating] = useState(0);

  useEffect(() => {
    loadOrder();
  }, []);

  const loadOrder = async () => {
    try {
      const data = await getResaleOrderDetails(id);
      setOrder(data.order);
    } catch (error) {
      console.log(error);
    }
  };

  // Download Invoice Function
  const downloadInvoice = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();

    // --- 1. TOP BRANDING & INVOICE TITLE ---
    // Minimal Top Accent Line
    doc.setFillColor(22, 163, 74); // Emerald 600
    doc.rect(20, 15, 30, 2, "F");

    // Company Name
    doc.setTextColor(15, 23, 42); // Zinc 900 (Deep Slate)
    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);
    doc.text("AGRIVISTA", 20, 30);

    // Subtitle
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139); // Slate 500
    doc.text("Marketplace Invoice Receipt", 20, 36);

    // Right Aligned "INVOICE" Watermark Text
    doc.setFont("helvetica", "bold");
    doc.setFontSize(28);
    doc.setTextColor(241, 245, 249); // Super Light Gray
    doc.text("INVOICE", pageWidth - 75, 32);

    // --- 2. METADATA TWO-COLUMN GRID ---
    // Divider Line
    doc.setDrawColor(241, 245, 249);
    doc.setLineWidth(1);
    doc.line(20, 48, pageWidth - 20, 48);

    // Column 1: Order Details
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139); // Slate 500
    doc.text("ORDER DETAILS", 20, 58);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42); // Zinc 900
    doc.text(`Order ID:`, 20, 66);
    doc.setFont("helvetica", "bold");
    doc.text(`#${order.id}`, 42, 66);

    doc.setFont("helvetica", "normal");
    doc.text(`Date:`, 20, 73);
    doc.setFont("helvetica", "bold");
    doc.text(
      `${new Date(order.created_at).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })}`,
      42,
      73
    );

    doc.setFont("helvetica", "normal");
    doc.text(`Status:`, 20, 80);
    doc.setFont("helvetica", "bold");
    doc.text(`${order.order_status}`, 42, 80);


    // Column 2: Merchant & Payment Details
    doc.setFont("helvetica", "bold");
    doc.setTextColor(100, 116, 139);
    doc.text("MERCHANT & PAYMENT", 120, 58);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(15, 23, 42);
    doc.text(`Farmer:`, 120, 66);
    doc.setFont("helvetica", "bold");
    doc.text(`${order.farmer_name}`, 142, 66);

    doc.setFont("helvetica", "normal");
    doc.text(`Payment:`, 120, 73);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(22, 163, 74); // Green text
    doc.text(`${order.payment_status}`, 142, 73);

    // --- 3. THE STATEMENT / TABLE AREA ---
    const startY = 95;

    // Table Header Block (Slate 900 Premium dark header)
    doc.setFillColor(15, 23, 42);
    doc.rect(20, startY, pageWidth - 40, 10, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.text("PRODUCT SPECIFICATION", 25, startY + 6.5);
    doc.text("QTY", 130, startY + 6.5);
    doc.text("TOTAL PRICE", pageWidth - 50, startY + 6.5, { align: "right" });

    // Table Row Block
    doc.setTextColor(30, 41, 59); // Slate 800
    doc.setFont("helvetica", "medium");
    doc.setFontSize(11);
    doc.text(`${order.product_name}`, 25, startY + 22);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`${order.quantity} Pcs`, 130, startY + 22);

    doc.setFont("helvetica", "bold");
    doc.text(`₹${order.total_price}.00`, pageWidth - 25, startY + 22, {
      align: "right",
    });

    // Underline below row
    doc.setDrawColor(241, 245, 249);
    doc.line(20, startY + 30, pageWidth - 20, startY + 30);

    // --- 4. CALCULATION SUMS ---
    const summaryY = startY + 42;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text("Subtotal:", pageWidth - 70, summaryY);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(15, 23, 42);
    doc.text(`₹${order.total_price}.00`, pageWidth - 25, summaryY, {
      align: "right",
    });

    doc.setFont("helvetica", "normal");
    doc.setTextColor(100, 116, 139);
    doc.text("Delivery:", pageWidth - 70, summaryY + 7);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(22, 163, 74);
    doc.text("FREE", pageWidth - 25, summaryY + 7, { align: "right" });

    // Total Highlight Box
    doc.setFillColor(248, 250, 252);
    doc.rect(pageWidth - 75, summaryY + 14, 55, 12, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text("Amount Paid:", pageWidth - 70, summaryY + 21.5);
    doc.setFontSize(12);
    doc.text(`₹${order.total_price}.00`, pageWidth - 25, summaryY + 21.5, {
      align: "right",
    });

    // --- 5. MINIMALIST FOOTER ---
    doc.setDrawColor(241, 245, 249);
    doc.line(20, 260, pageWidth - 20, 260);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184); // Slate 400
    doc.text(
      "This is a computer-generated document. No signature required.",
      20,
      268
    );
    doc.text("Agrivista Platform © 2026", pageWidth - 20, 268, {
      align: "right",
    });

    // Save Action
    doc.save(`Invoice-${order.id}.pdf`);
  };

  // Submit Rating Function
  const submitRating = () => {
    alert(`Thanks for rating ${rating} stars ⭐`);
  };

  if (!order) {
    return (
      <div className="p-10 text-zinc-500 font-medium animate-pulse">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50/50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-zinc-900 transition-colors mb-6 group"
        >
          <ArrowLeft
            size={16}
            className="transition-transform group-hover:-translate-x-0.5"
          />
          Back
        </button>

        {/* Main Card */}
        <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6 sm:p-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row gap-6 pb-6 border-b border-zinc-100">
            <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-xl overflow-hidden border bg-zinc-50">
              <img
                src={order.image}
                alt={order.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900">
                  {order.name}
                </h1>
                <p className="text-sm text-zinc-400 mt-2">
                  Resale Order #
                  <span className="font-semibold text-zinc-700 ml-1">
                    {order.id}
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap gap-3 mt-4">
                <span className="bg-emerald-100 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-full text-xs font-bold">
                  {order.payment_status}
                </span>
                <span className="bg-blue-100 text-blue-700 border border-blue-200 px-3 py-1 rounded-full text-xs font-bold">
                  {order.order_status}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Information */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
            <div className="bg-zinc-50 rounded-xl border p-4 flex gap-4">
              <div className="w-11 h-11 rounded-lg bg-white border flex items-center justify-center">
                <MapPin size={20} className="text-zinc-500" />
              </div>
              <div>
                <p className="text-xs uppercase text-zinc-400 font-bold">
                  Seller
                </p>
                <h3 className="font-bold text-zinc-800 mt-1">
                  {order.seller_name}
                </h3>
              </div>
            </div>

            <div className="bg-zinc-50 rounded-xl border p-4 flex gap-4">
              <div className="w-11 h-11 rounded-lg bg-white border flex items-center justify-center">
                <Truck size={20} className="text-zinc-500" />
              </div>
              <div>
                <p className="text-xs uppercase text-zinc-400 font-bold">
                  Tracking Number
                </p>
                <h3 className="font-bold text-zinc-800 mt-1">
                    {order.tracking_number || "--"}
                </h3>
              </div>
            </div>
            <div className="bg-zinc-50 rounded-xl border p-4 flex gap-4">
  <div className="w-11 h-11 rounded-lg bg-white border flex items-center justify-center">
    <Truck size={20} className="text-zinc-500" />
  </div>

  <div>
    <p className="text-xs uppercase text-zinc-400 font-bold">
      Courier
    </p>

    <h3 className="font-bold text-zinc-800 mt-1">
      {order.courier_name || "Not Assigned"}
    </h3>
  </div>
</div>

            <div className="bg-zinc-50 rounded-xl border p-4 flex gap-4">
              <div className="w-11 h-11 rounded-lg bg-white border flex items-center justify-center">
                <Calendar size={20} className="text-zinc-500" />
              </div>
              <div>
                <p className="text-xs uppercase text-zinc-400 font-bold">
                  Order Date
                </p>
                <h3 className="font-bold text-zinc-800 mt-1">
                  {new Date(order.created_at).toLocaleDateString()}
                </h3>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="mt-8 bg-zinc-50 border rounded-xl p-6">
            <h2 className="text-lg font-bold mb-5">Order Summary</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <p className="text-xs uppercase text-zinc-400 font-bold">
                  Quantity
                </p>
                <h3 className="font-bold text-lg mt-1">{order.quantity}</h3>
              </div>

              <div>
                <p className="text-xs uppercase text-zinc-400 font-bold">
                  Unit
                </p>
                <h3 className="font-bold text-lg mt-1">{order.unit}</h3>
              </div>

              <div>
                <p className="text-xs uppercase text-zinc-400 font-bold">
                  Price
                </p>
                <h3 className="font-bold text-lg mt-1">
                  ₹{order.price_per_unit}
                </h3>
              </div>

              <div>
                <p className="text-xs uppercase text-zinc-400 font-bold">
                  Total
                </p>
                <h3 className="font-bold text-lg text-emerald-600 mt-1">
                  ₹{order.total_price}
                </h3>
              </div>
            </div>
          </div>

          {/* Delivery Timeline Progress */}
          <div className="mt-10 bg-zinc-50 border border-zinc-100 rounded-xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-zinc-900">
                Delivery Progress
              </h2>
              <span className="text-sm font-semibold text-emerald-600">
                {order.order_status}
              </span>
            </div>

            {/* Progress Labels */}
           <div className="flex justify-between text-xs font-bold uppercase tracking-wider mb-3">

  <span className={getStep(order.order_status) >= 1 ? "text-emerald-600" : "text-zinc-400"}>
    Pending
  </span>

  <span className={getStep(order.order_status) >= 2 ? "text-emerald-600" : "text-zinc-400"}>
    Confirmed
  </span>

  <span className={getStep(order.order_status) >= 3 ? "text-emerald-600" : "text-zinc-400"}>
    Packed
  </span>

  <span className={getStep(order.order_status) >= 4 ? "text-emerald-600" : "text-zinc-400"}>
    Dispatched
  </span>

  <span className={getStep(order.order_status) >= 5 ? "text-emerald-600" : "text-zinc-400"}>
    Delivered
  </span>

</div>

            {/* Progress Bar */}
            <div className="w-full h-2 rounded-full bg-zinc-200 overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-700"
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

          {/* Timeline History */}
          <div className="mt-10">
            <h2 className="text-lg font-bold text-zinc-900 mb-6">
              Order Timeline
            </h2>

            <div className="relative border-l border-zinc-200 ml-4 pl-8 space-y-8">
              {/* Pending */}
              <div className="relative">
                <div
                  className={`absolute -left-[39px] w-5 h-5 rounded-full border-4 bg-white ${
                    getStep(order.order_status) >= 1
                      ? "border-emerald-500"
                      : "border-zinc-300"
                  }`}
                />
                <h3
                  className={`font-bold ${
                    getStep(order.order_status) >= 1
                      ? "text-zinc-900"
                      : "text-zinc-400"
                  }`}
                >
                  Order Placed
                </h3>
                <p className="text-sm text-zinc-500 mt-1">
                  {new Date(order.created_at).toLocaleString()}
                </p>
              </div>

              {/* Processing */}
              <div className="relative">
                <div
                  className={`absolute -left-[39px] w-5 h-5 rounded-full border-4 bg-white ${
                    getStep(order.order_status) >= 2
                      ? "border-emerald-500"
                      : "border-zinc-300"
                  }`}
                />
                <h3
                  className={`font-bold ${
                    getStep(order.order_status) >= 2
                      ? "text-zinc-900"
                      : "text-zinc-400"
                  }`}
                >
                  Confirmed
                </h3>
                <p className="text-sm text-zinc-500">
                 Seller confirmed your order.
                </p>
              </div>

              {/* Shipped */}
              <div className="relative">
                <div
                  className={`absolute -left-[39px] w-5 h-5 rounded-full border-4 bg-white ${
                    getStep(order.order_status) >= 3
                      ? "border-emerald-500"
                      : "border-zinc-300"
                  }`}
                />
                <h3
                  className={`font-bold ${
                    getStep(order.order_status) >= 3
                      ? "text-zinc-900"
                      : "text-zinc-400"
                  }`}
                >
                 Packed
                </h3>
                <p className="text-sm text-zinc-500">
                  Your order has been packed.
                </p>
              </div>
              <div className="relative">
  <div
    className={`absolute -left-[39px] w-5 h-5 rounded-full border-4 bg-white ${
      getStep(order.order_status) >= 4
        ? "border-emerald-500"
        : "border-zinc-300"
    }`}
  />

  <h3
    className={`font-bold ${
      getStep(order.order_status) >= 4
        ? "text-zinc-900"
        : "text-zinc-400"
    }`}
  >
    Dispatched
  </h3>

  <p className="text-sm text-zinc-500">
    Seller dispatched your order.
  </p>
</div>

              {/* Delivered */}
              <div className="relative">
                <div
                  className={`absolute -left-[39px] w-5 h-5 rounded-full border-4 bg-white ${
                    getStep(order.order_status)>=5
                      ? "border-emerald-500"
                      : "border-zinc-300"
                  }`}
                />
                <h3
                  className={`font-bold ${
                    getStep(order.order_status)>=5
                      ? "text-zinc-900"
                      : "text-zinc-400"
                  }`}
                >
                  Delivered
                </h3>
                <p className="text-sm text-zinc-500">
                 {order.delivered_at
 ? `Delivered on ${new Date(order.delivered_at).toLocaleString()}`
 : "Waiting for delivery"}
                </p>
              </div>
            </div>
          </div>

          {/* Estimated Delivery */}
          <div className="mt-10 bg-emerald-50 border border-emerald-100 rounded-xl p-5 flex items-center gap-4">
            <Truck className="text-emerald-600" size={28} />
            <div>
              <h3 className="font-bold text-zinc-900">Estimated Delivery</h3>
              <p className="text-sm text-zinc-600 mt-1">
                {order.estimated_delivery
                  ? new Date(order.estimated_delivery).toLocaleDateString()
                  : "Within 5-7 Working Days"}
              </p>
            </div>
          </div>

          {/* Rating Section */}
          {order.order_status === "Delivered" && (
            <div className="mt-10 bg-white border rounded-xl p-6">
              <h2 className="text-lg font-bold mb-5">Rate Your Purchase</h2>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={28}
                    onClick={() => setRating(star)}
                    className={`cursor-pointer transition-all ${
                      rating >= star
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-zinc-300 hover:text-yellow-400"
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={submitRating}
                className="mt-5 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold px-6 py-2 rounded-xl"
              >
                Submit Rating
              </button>
            </div>
          )}

          {/* Seller Information */}
          <div className="mt-10 bg-white border rounded-xl p-6">
            <h2 className="text-lg font-bold mb-5">Seller Information</h2>
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <p className="text-xs uppercase text-zinc-400 font-bold">
                  Seller Name
                </p>
                <h3 className="font-bold text-lg mt-1">
                  {order.seller_name}
                </h3>
              </div>
              <div>
                <p className="text-xs uppercase text-zinc-400 font-bold">
                  Product Location
                </p>
                <h3 className="font-bold text-lg mt-1">
                  {order.location || "N/A"}
                </h3>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-10 pt-6 border-t border-zinc-100 flex flex-wrap gap-3">
            <button
              onClick={downloadInvoice}
              className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white px-5 py-3 rounded-xl font-semibold"
            >
              <Download size={18} />
              Download Invoice
            </button>

            <button
              onClick={() => {
                window.open(`https://wa.me/91XXXXXXXXXX`);
              }}
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 rounded-xl font-semibold"
            >
              <Phone size={18} />
              Chat Seller
            </button>

            <button
              onClick={() => navigate(-1)}
              className="ml-auto inline-flex items-center gap-2 border border-zinc-300 hover:bg-zinc-100 px-5 py-3 rounded-xl font-semibold"
            >
              <ArrowLeft size={18} />
              Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResaleTrackOrder;