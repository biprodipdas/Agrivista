import api from "@/lib/api";

export const createContractPayment = async (
  contractId,
  paymentStage
) => {

  const token = localStorage.getItem("token");

  const response = await api.post(
    "/payments/contract",
    {
      contractId,
      paymentStage,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};



export const createMarketplacePayment = async (orderId) => {

    const token = localStorage.getItem("token");

    const response = await api.post(

        "/payments/marketplace",

        { orderId },

        {

            headers: {

                Authorization: `Bearer ${token}`,

            },

        }

    );

    return response.data;

};

export const verifyMarketplacePayment = async (data) => {

    const token = localStorage.getItem("token");

    const response = await api.post(

        "/payments/marketplace/verify",

        data,

        {

            headers: {

                Authorization: `Bearer ${token}`,

            },

        }

    );

    return response.data;

};

export const createResalePayment = async (items) => {

    const token = localStorage.getItem("token");

    const response = await api.post(

        "/payments/resale",

        {
            items,
        },

        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }

    );

    return response.data;

};


export const verifyResalePayment = async (
    data
) => {

    const token = localStorage.getItem("token");

    const response = await api.post(

        "/payments/resale/verify",

        data,

        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }

    );

    return response.data;
};

export const fetchBuyerTotalSpent = async () => {
  const token = localStorage.getItem("token");

  const response = await api.get("/payments/buyer/total-spent", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};
