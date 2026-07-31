
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";


import {
  createResalePayment,
  verifyResalePayment,
} from "@/services/paymentService";

import {
  clearCart,
} from "@/services/cartService";

const ResaleCheckoutPage = () => {

  const navigate = useNavigate();
  const location = useLocation();

  const items =
    location.state?.items || [];

  const fromCart =
    location.state?.fromCart || false;

  const [loading, setLoading] =
    useState(false);

const total = items.reduce(
 (sum,item)=>
 sum +
 Number(item.price || item.price_per_unit) *
 Number(item.quantity),
0
);

  /*
==========================================
Resale Payment
==========================================
*/

  const handlePayment = async () => {

    try {

      setLoading(true);

     const response = await createResalePayment(
         items.map(item => ({

          resale_listing_id:
            item.resale_listing_id,

        quantity:
            item.quantity,
    }))
);
    

      const options = {

        key:
          import.meta.env.VITE_RAZORPAY_KEY_ID,

        amount:
          response.order.amount,

        currency:
          response.order.currency,

        order_id:
          response.order.id,

        name: "AGRIVISTA",

        description:
          "Resale Product Payment",

        handler: async function (res) {

          try {
    const verify = await verifyResalePayment({
    razorpay_order_id: res.razorpay_order_id,
    razorpay_payment_id: res.razorpay_payment_id,
    razorpay_signature: res.razorpay_signature,
    items: response.items,
});

if (!verify.success) {
    alert("Payment Verification Failed");
    return;
}
    
        if (fromCart) {
              await clearCart();
            }
navigate("/order-success", {
    state: {
        type: "resale",
        orders: verify.orders,
        total,
    },
});
          } catch (error) {

            console.log(error);

            alert(
              "Payment Verification Failed"
            );

          }

        },

        theme: {

          color: "#059669",

        },

      };

      const razorpay =
        new window.Razorpay(options);

      razorpay.on(
        "payment.failed",
        function () {

          alert("Payment Failed");

        }
      );

      razorpay.open();

    } catch (error) {

      console.log(error);

      alert(

        error?.response?.data?.message ||

        "Checkout Failed"

      );

    } finally {

      setLoading(false);

    }

  };

  return (
    <div className="min-h-screen bg-zinc-50 py-10 px-4">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">

        {/* ============================
            Left Section
        ============================ */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border p-6">
          <div className="flex items-center justify-between mb-6 border-b pb-4">
            <h2 className="text-2xl font-bold">Resale Checkout</h2>
            <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm">
              {items.length} Item
            </span>
          </div>

          <div className="space-y-5">
            {items.map((item) => (
              <div key={item.id} className="border rounded-xl p-5 flex gap-5">
                <img
                  src={item.image || "https://images.unsplash.com/photo-1542838132-92c53300491e"}
                  alt={item.product_name || item.name}
                  className="w-28 h-28 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <h3 className="text-xl font-bold">{item.product_name || item.name}</h3>
                  <p className="text-sm text-gray-500 mt-2">
                    Seller : <span className="font-medium ml-1">{item.seller_name}</span>
                  </p>
                  <p className="text-sm text-gray-500">
                    Quantity : <span className="font-medium ml-1">{item.quantity}</span>
                  </p>
                  <p className="text-sm text-gray-500">
                    Price : <span className="font-medium ml-1">₹{item.price || item.price_per_unit}</span>
                  </p>
                </div>
                <div className="text-xl font-bold text-emerald-600">
                  ₹{
                Number(item.price || item.price_per_unit) *
               Number(item.quantity)
              }
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ============================
            Right Section
        ============================ */}
        <div className="bg-white rounded-2xl shadow-sm border p-6 h-fit sticky top-6">
          <h2 className="text-xl font-bold mb-5">Price Details</h2>

          <div className="space-y-3">
            <div className="flex justify-between">
              <span>Product Total</span>
              <span className="font-semibold">₹{total}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Charge</span>
              <span className="text-green-600 font-semibold">FREE</span>
            </div>
          </div>

          <hr className="my-5" />

          <div className="flex justify-between text-xl font-bold">
            <span>Grand Total</span>
            <span className="text-emerald-600">₹{total}</span>
          </div>

          <button
            onClick={handlePayment}
            disabled={loading}
            className="w-full mt-8 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-xl transition disabled:opacity-60"
          >
            {loading ? "Processing..." : "Proceed To Payment"}
          </button>
        </div>

      </div>
    </div>
  );
};

export default ResaleCheckoutPage;