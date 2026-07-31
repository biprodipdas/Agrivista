import api from "@/lib/api";


export const createResaleListing = async (data) => {
    const token = localStorage.getItem("token");
    const response = await api.post(
        "/resale",
        data,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
    return response.data;
};


export const getBuyerResaleListings = async () => {
    const token = localStorage.getItem("token");
    const response = await api.get(
        "/resale/buyer",
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
    return response.data.listings; 
};


export const getResaleListingById = async (id) => {
    const token = localStorage.getItem("token");
    const response = await api.get(
        `/resale/${id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
    return response.data.listing; 
};


export const updateResaleListing = async (id, data) => {
    const token = localStorage.getItem("token");
    const response = await api.put(
        `/resale/${id}`,
        data,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
    return response.data.listing || response.data; 
};


export const getMarketplaceListings = async () => {
    const response = await api.get("/resale");
    return response.data.listings;
};


export const deleteResaleListing = async (id) => {
    const token = localStorage.getItem("token"); 
    const response = await api.delete(
        `/resale/${id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`, 
            },
        }
    );
    return response.data;
};

