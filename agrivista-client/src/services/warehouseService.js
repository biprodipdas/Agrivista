import api from "@/lib/api";

export const getBuyerWarehouse = async () => {

    const token =
    localStorage.getItem("token");

    const response =
    await api.get(

        "/warehouse/buyer",

        {
            headers:{
                Authorization:
                `Bearer ${token}`
            }
        }

    );

    return response.data.warehouse;

};

export const getWarehouseById = async (id) => {

  const token = localStorage.getItem("token");

  const response = await api.get(
    `/warehouse/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data.warehouse;
};

export const updateWarehouse = async (
  id,
  warehouse
) => {

  const token =
  localStorage.getItem("token");

  const response =
  await api.put(

    `/warehouse/${id}`,

    warehouse,

    {

      headers:{

        Authorization:
        `Bearer ${token}`

      }

    }

  );

  return response.data.warehouse;

};