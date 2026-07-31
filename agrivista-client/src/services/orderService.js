import api from "@/lib/api";

export const placeOrder =
  async (orderData) => {

    const token =
      localStorage.getItem(
        "token"
      );

    const response =
      await api.post(
        "/orders",
        orderData,
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

    return response.data;
};

export const createMarketplaceOrder =
  async (orderData) => {

    const token =
      localStorage.getItem(
        "token"
      );

    const response =
      await api.post(
        "/marketplace",
         orderData,
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

    return response.data;
};

export const getFarmerOrders =
  async () => {

    const token =
      localStorage.getItem(
        "token"
      );

    const response =
      await api.get(
        "/farmer/orders",
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

    return response.data.orders;
};

/*
=========================================
Farmer Marketplace Orders
=========================================
*/

export const getFarmerMarketplaceOrders = async () => {

    const token = localStorage.getItem("token");

    const response = await api.get(

        "/farmer/marketplace/orders",

        {

            headers: {

                Authorization: `Bearer ${token}`

            }

        }

    );

    return response.data.orders;

};

export const updateMarketplaceOrderStatus = async (

    orderId,

    status

) => {

    const token =

        localStorage.getItem("token");

    const response = await api.put(

        `/farmer/marketplace/orders/${orderId}/status`,

        {

            status,

        },

        {

            headers: {

                Authorization: `Bearer ${token}`

            }

        }

    );

    return response.data;

};

export const updateOrderStatus =
  async (
    orderId,
    status
  ) => {

    const token =
      localStorage.getItem(
        "token"
      );

    const response =
      await api.put(
        `/orders/${orderId}/status`,
        { status },
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

    return response.data;
};

export const getBuyerOrders =
async () => {


const token =
  localStorage.getItem(
    "token"
  );

const response =
  await api.get(
    "/buyer/orders",
    {
      headers: {
        Authorization:
          `Bearer ${token}`,
      },
    }
  );

return response.data.orders;

};

export const getBuyerStats =
async () => {


const token =
  localStorage.getItem(
    "token"
  );

const response =
  await api.get(
    "/buyer/stats",
    {
      headers: {
        Authorization:
          `Bearer ${token}`,
      },
    }
  );

return response.data.stats;


};

/*
=========================================
Consumer Orders
=========================================
*/

export const getConsumerOrders = async () => {

    const token = localStorage.getItem("token");

    const response = await api.get(
        "/consumer/orders",
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data.orders;
};

export const getConsumerOrderById = async (id) => {

    const token = localStorage.getItem("token");

    const response = await api.get(

        `/consumer/orders/${id}`,

        {

            headers:{

                Authorization:`Bearer ${token}`

            }

        }

    );

    return response.data.order;

};

export const getConsumerDashboard = async ()=>{

const token=

localStorage.getItem("token");

const response=

await api.get(

"/consumer/dashboard",

{

headers:{

Authorization:`Bearer ${token}`

}

}

);

return response.data.dashboard;

};

export const getConsumerRecentOrders = async ()=>{

    const token=localStorage.getItem("token");

    const res=await api.get(

        "/consumer/recent-orders",

        {

            headers:{
                Authorization:`Bearer ${token}`
            }

        }

    );

    return res.data.orders;

};

export const updateMarketplaceTracking = async (id, body) => {

  const token = localStorage.getItem("token");

  const response = await api.put(
    `/farmer/marketplace/orders/${id}/tracking`,
    body,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data.order;
};