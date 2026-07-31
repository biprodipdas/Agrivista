import api from "@/lib/api";

export const createContract =
async (data) => {

  const token =
  localStorage.getItem(
    "token"
  );

  const response =
  await api.post(
    "/contracts",
    data,
    {
      headers:{
        Authorization:
        `Bearer ${token}`
      }
    }
  );

  return response.data;
};

export const getBuyerContracts =
async () => {

  const token =
  localStorage.getItem("token");

  const response =
  await api.get(
    "/buyer/contracts",
    {
      headers:{
        Authorization:
        `Bearer ${token}`
      }
    }
  );

  return response.data.contracts;
};

export const getFarmerContracts =
async () => {

  const token =
  localStorage.getItem(
    "token"
  );

  const response =
  await api.get(
    "/farmer/contracts",
    {
      headers:{
        Authorization:
        `Bearer ${token}`
      }
    }
  );

  return response.data.contracts;
};

export const updateContractStatus =
async (
  contractId,
  status
) => {
  const token = localStorage.getItem("token");

  const response = await api.put(
    `/contracts/${contractId}/status`,
    { status },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data.contract;
};

export const getBuyerInventory = async () => {

  const token = localStorage.getItem("token");

  const response = await api.get(
    "/inventory/buyer",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data.inventory;
};