import api from "@/lib/api";


export const sendNegotiationOffer = async (data) => {
  const token = localStorage.getItem("token");

  const response = await api.post(
    "/negotiations/send",
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};


export const getBuyerNegotiations = async () => {
  const token = localStorage.getItem("token");

  const response = await api.get(
    "/negotiations/my-negotiations",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data.negotiations;
};


export const getFarmerNegotiations = async () => {
  const token = localStorage.getItem("token");

  const response = await api.get(
    "/negotiations/farmer-negotiations",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data.negotiations;
};


export const updateNegotiationStatus = async (negotiationId, status) => {
  const token = localStorage.getItem("token");

  const response = await api.put(
    `/negotiations/${negotiationId}/status`,
    { status },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data.negotiation;
};