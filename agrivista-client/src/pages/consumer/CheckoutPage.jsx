import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

import {
  createMarketplaceOrder,
} from "@/services/orderService";

import {
 
  verifyMarketplacePayment,
} from "@/services/paymentService";

import {
  clearCart,
} from "@/services/cartService";

const CheckoutPage = () => {

  const navigate = useNavigate();
  const location = useLocation();

  const type =
    location.state?.type || "marketplace";

  const items =
    location.state?.items || [];

  const fromCart =
    location.state?.fromCart || false;

  const listing =
    location.state?.listing || null;

  const quantity =
    location.state?.quantity || 1;

  const [loading, setLoading] =
    useState(false);

  const total =
    type === "marketplace"

      ? items.reduce((sum, item) => {

          const product =
            item.product || item;

          return (
            sum +
            Number(product.price) *
              Number(item.quantity)
          );

        }, 0)

      : Number(listing?.price_per_unit || 0) *
        Number(quantity);

        console.log(items);

  const handleMarketplacePayment =
    async () => {
      try {
        const marketplaceItems =
          items.map((item) => {
            const product =
              item.product || item;
            return {
              farmer_id:
                product.farmer_id,

              product_id:
                product.product_id ||
                product.id,

              quantity:
                item.quantity,

              total_price:
                Number(product.price) *
                Number(item.quantity),
            };
          });

       const response =
          await createMarketplaceOrder({
            items:
              marketplaceItems,
          });

       
        const razorpayOrder =
          response.razorpayOrder;

        if (!razorpayOrder) {
          throw new Error(
            "Payment Order Failed"
          );

        }
        return {
          razorpayOrder,
          items : response.items,
        };

      } catch (error) {
       throw error;
      }

  };

  const handleResalePayment =
    async () => {
      try {
        const response =
          await createResalePayment(
            listing.id,
            quantity
          );
        return {
          razorpayOrder:
            response.order,
          resaleOrder:
            response.resaleOrder,
        };
      }
      catch (error) {
        throw error;
      }

  };

  /*
==========================================
Place Order
==========================================
*/
const handlePlaceOrder = async () => {
  try {
    setLoading(true);

    /*
    ==========================================
    Marketplace
    ==========================================
    */
    if (type === "marketplace") {
      const { razorpayOrder, items:marketplaceItems } = await handleMarketplacePayment();

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        order_id: razorpayOrder.id,
        name: "AGRIVISTA",
        description: "Marketplace Payment",
        handler: async function (response) {
          try {
            const verify = await verifyMarketplacePayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              items : marketplaceItems,
            });
            console.log("VERIFY RESPONSE =", verify);

            if (fromCart) {
              await clearCart();
            }

            navigate("/order-success", {
              state: {
                type: "marketplace",
                // orders: createdOrders,
                total,
                payment: verify.payment,
                orders: verify.orders,
                
              },
              
            });
          } catch (error) {
            console.log(error);
            alert("Payment Verification Failed");
          }
        },
        theme: {
          color: "#059669",
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.on("payment.failed", function () {
        alert("Payment Failed");
      });
      razorpay.open();
      return;
    }

    /*
    ==========================================
    Resale
    ==========================================
    */
    if (type === "resale") {
      const { razorpayOrder, resaleOrder } = await handleResalePayment();

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        order_id: razorpayOrder.id,
        name: "AGRIVISTA",
        description: "Resale Payment",
        handler: async function (response) {
          try {
            await verifyResalePayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              resaleOrderId: resaleOrder.id,
            });

            navigate("/order-success", {
              state: {
                type: "resale",
                order: resaleOrder,
                total,
              },
            });
          } catch (error) {
            console.log(error);
            alert("Payment Verification Failed");
          }
        },
        theme: {
          color: "#059669",
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.on("payment.failed", function () {
        alert("Payment Failed");
      });
      razorpay.open();
    }
  } catch (error) {
    console.log(error);
    alert(error?.response?.data?.message || "Checkout Failed");
  } finally {
    setLoading(false);
  }
}; 

return (
  <div className="min-h-screen bg-zinc-50 py-10 px-4">
    <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">

      {/* ==============================
          Left Section
      ============================== */}
      <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border p-6">
        <div className="flex items-center justify-between mb-6 border-b pb-4">
          <h2 className="text-2xl font-bold">
            {type === "marketplace" ? "Marketplace Checkout" : "Resale Checkout"}
          </h2>
          <span className="text-sm bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full">
            {type === "marketplace" ? `${items.length} Item` : "1 Item"}
          </span>
        </div>

        {/* ======================================
            Marketplace Items
        ====================================== */}
        {type === "marketplace" && (
          <div className="space-y-5">
            {items.map((item, index) => {
              const product = item.product || item;
              return (
                <div key={index} className="flex gap-5 border rounded-xl p-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-28 h-28 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{product.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">
                      Farmer :
                      <span className="font-medium ml-1">{product.farmer_name}</span>
                    </p>
                    <p className="text-sm text-gray-500">
                      Quantity :
                      <span className="font-medium ml-1">{item.quantity}</span>
                    </p>
                    <p className="text-sm text-gray-500">
                      Price :
                      <span className="font-medium ml-1">₹{product.price}</span>
                    </p>
                  </div>
                  <div className="font-bold text-lg">
                    ₹{Number(product.price) * Number(item.quantity)}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ======================================
            Resale Item
        ====================================== */}
        {type === "resale" && listing && (
          <div className="border rounded-xl p-5 flex gap-5">
            <img
              src={listing.image}
              alt={listing.name}
              className="w-32 h-32 rounded-xl object-cover"
            />
            <div className="flex-1">
              <h3 className="text-xl font-bold">{listing.name}</h3>
              <p className="text-sm text-gray-500 mt-2">
                Seller :
                <span className="font-medium ml-1">{listing.seller_name}</span>
              </p>
              <p className="text-sm text-gray-500">
                Category :
                <span className="font-medium ml-1">{listing.category_name}</span>
              </p>
              <p className="text-sm text-gray-500">
                Quantity :
                <span className="font-medium ml-1">{quantity}</span>
              </p>
              <p className="text-sm text-gray-500">
                Price Per Unit :
                <span className="font-medium ml-1">₹{listing.price_per_unit}</span>
              </p>
            </div>
            <div className="text-xl font-bold">
              ₹{total}
            </div>
          </div>
        )}
      </div>
      {/* ==============================
          Right Section
      ============================== */}
      <div className="bg-white rounded-2xl shadow-sm border p-6 h-fit sticky top-6">
        <h2 className="text-xl font-bold mb-5">Price Details</h2>

        <div className="space-y-3">
          <div className="flex justify-between">
            <span>
              {type === "marketplace" ? "Items Total" : "Product Total"}
            </span>
            <span className="font-semibold">₹{total}</span>
          </div>

          <div className="flex justify-between">
            <span>Delivery Charge</span>
            <span className="text-green-600 font-semibold">FREE</span>
          </div>
        </div>

        <hr className="my-5" />

        <div className="flex justify-between text-lg font-bold">
          <span>Grand Total</span>
          <span>₹{total}</span>
        </div>

        <button
          onClick={handlePlaceOrder}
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

export default CheckoutPage;