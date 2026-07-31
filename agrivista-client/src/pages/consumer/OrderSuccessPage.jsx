import { Link, useLocation } from "react-router-dom";

const OrderSuccessPage = () => {
  const location = useLocation();
  const payment = location.state?.payment;

  const orders = location.state?.orders || [];

  const total = location.state?.total || 0;

  if (!orders.length) {

    return (

      <div className="min-h-screen flex items-center justify-center">

        <div className="bg-white p-8 rounded-xl shadow">

          <h2 className="text-2xl font-bold">

            No Order Found

          </h2>

          <Link
            to="/marketplace"
            className="mt-5 inline-block bg-green-600 text-white px-6 py-3 rounded-lg"
          >

            Continue Shopping

          </Link>

        </div>

      </div>

    );

  }

  return (

    <div className="min-h-screen bg-slate-100 py-12">

      <div className="max-w-4xl mx-auto">

        <div className="bg-white rounded-2xl shadow-lg p-8">

          <div className="flex justify-center">

            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">

              <span className="text-5xl text-green-600">

                ✓

              </span>

            </div>

          </div>

          <h1 className="text-4xl font-bold text-center mt-5 text-green-700">

            Payment Successful

          </h1>

          <p className="text-center text-gray-600 mt-3">

            Thank you for shopping with AGRIVISTA

          </p>

          <div className="mt-8 border rounded-xl">

            {

              orders.map((order) => (

                <div

                  key={order.id}

                  className="border-b p-5"

                >

                  <div className="flex justify-between">

                    <span className="font-semibold">

                      Order ID

                    </span>

                    <span>

                      #{order.id}

                    </span>

                  </div>

                  <div className="flex justify-between mt-2">

                    <span className="font-semibold">

                      Payment Status

                    </span>

                    <span className="text-green-600 font-bold">

                      Paid

                    </span>

                  </div>

                  <div className="flex justify-between mt-2">

                    <span className="font-semibold">

                      Payment Method

                    </span>

                    <span>

                      Razorpay

                    </span>

                  </div>

                  <div className="flex justify-between mt-2">

                    <span className="font-semibold">

                      Amount

                    </span>

                    <span>

                      ₹{order.total_price}

                    </span>

                  </div>


                </div>

              ))

            }

          </div>

          <div className="mt-8 bg-slate-50 rounded-xl p-5">

            <div className="flex justify-between text-xl font-bold">

              <span>

                Grand Total

              </span>

              <span>

                ₹{total}

              </span>

            </div>

          </div>

          <div className="grid md:grid-cols-2 gap-5 mt-10">

            <Link

              to="/marketplace"

              className="bg-green-600 hover:bg-green-700 text-white text-center py-3 rounded-xl font-semibold"

            >

              Continue Shopping

            </Link>

            <Link

              to="/consumer/orders"

              className="bg-blue-600 hover:bg-blue-700 text-white text-center py-3 rounded-xl font-semibold"

            >

              View My Orders

            </Link>

          </div>

        </div>

      </div>

    </div>

  );

};

export default OrderSuccessPage;