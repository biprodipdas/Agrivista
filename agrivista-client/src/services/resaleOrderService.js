import api from "@/lib/api";

/*
=========================================
My Resale Orders
=========================================
*/

export const getMyResaleOrders = async () => {

    const token = localStorage.getItem("token");

    const response = await api.get(

        "/resale-orders/my-orders",

        {

            headers: {

                Authorization: `Bearer ${token}`,

            },

        }

    );

    return response.data;

};

/*
=========================================
Single Resale Order
=========================================
*/

export const getResaleOrderDetails = async (
    id
) => {

    const token = localStorage.getItem("token");

    const response = await api.get(

        `/resale-orders/my-orders/${id}`,

        {

            headers: {

                Authorization: `Bearer ${token}`,

            },

        }

    );

    return response.data;

};

/*
=========================================
Buyer Incoming Orders
=========================================
*/

export const getBuyerResaleOrders = async () => {

    const token = localStorage.getItem("token");

    const response = await api.get(

        "/resale-orders/buyer-orders",

        {

            headers: {

                Authorization: `Bearer ${token}`,

            },

        }

    );

    return response.data;

};

/*
=========================================
Update Resale Order Status
=========================================
*/

export const updateResaleOrderStatus = async (
    orderId,
    status
) => {
    const token = localStorage.getItem("token");
    const response = await api.put(
        `/resale-orders/${orderId}/status`,
        {
            status,
        },
        {

            headers: {

                Authorization: `Bearer ${token}`,

            },

        }

    );

    return response.data;

};


export const getBuyerResaleOrderDetails = async (
    id
) => {

    const token = localStorage.getItem("token");

    const response = await api.get(

        `/resale-orders/buyer-orders/${id}`,

        {

            headers:{

                Authorization:`Bearer ${token}`

            }

        }

    );

    return response.data;

};



export const dispatchResaleOrder = async (

    orderId,

    data

) => {

    const token = localStorage.getItem("token");

    const response = await api.put(

        `/resale/dispatch/${orderId}`,

        data,

        {

            headers: {

                Authorization: `Bearer ${token}`,

            },

        }

    );

    return response.data;

};

