import {
useEffect,
useState,
} from "react";

import FarmerSidebar
from "@/components/farmer/FarmerSidebar";

import {
getFarmerOrders,
updateOrderStatus,
} from "@/services/orderService";

const FarmerOrders = () => {

const [orders, setOrders] =
useState([]);

const [loading, setLoading] =
useState(true);

useEffect(() => {
loadOrders();
}, []);

const loadOrders =
async () => {


  try {

    const data =
      await getFarmerOrders();

    setOrders(data);

  } catch (error) {

    console.error(error);

  } finally {

    setLoading(false);

  }
};


const handleStatusChange =
async (
orderId,
status
) => {


  try {

    await updateOrderStatus(
      orderId,
      status
    );

    loadOrders();

  } catch (error) {

    console.error(error);

  }
};


return ( <div className="flex min-h-screen bg-slate-100">


  <FarmerSidebar />

  <div className="flex-1 p-8">

    <h1 className="text-4xl font-bold mb-8">
      Farmer Orders
    </h1>

    {loading ? (

      <p>Loading...</p>

    ) : orders.length === 0 ? (

      <p>No Orders Found</p>

    ) : (

      <div className="space-y-5">

        {orders.map(
          (order) => (

            <div
              key={order.id}
              className="
              bg-white
              rounded-xl
              shadow
              p-5"
            >

              <h2 className="text-xl font-bold">
                {order.product_name}
              </h2>

              <p>
                Buyer:
                {" "}
                {order.buyer_name}
              </p>

              <p>
                Email:
                {" "}
                {order.buyer_email}
              </p>

              <p>
                Quantity:
                {" "}
                {order.quantity}
              </p>

              <p>
                Total:
                ₹{order.total_price}
              </p>

              <div className="mt-3">

                <label className="font-medium">
                  Status:
                </label>

                <select
                  value={order.status}
                  onChange={(e) =>
                    handleStatusChange(
                      order.id,
                      e.target.value
                    )
                  }
                  className="
                    ml-3
                    border
                    rounded-lg
                    px-3
                    py-1
                  "
                >

                  <option value="Pending">
                    Pending
                  </option>

                  <option value="Accepted">
                    Accepted
                  </option>

                  <option value="Shipped">
                    Shipped
                  </option>

                  <option value="Delivered">
                    Delivered
                  </option>

                  <option value="Harvest Ready">
                    Harvest Ready
                  </option>

                </select>

              </div>

            </div>
          )
        )}

      </div>

    )}

  </div>

</div>


);
};

export default FarmerOrders;
