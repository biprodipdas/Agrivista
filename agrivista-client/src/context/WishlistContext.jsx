import { createContext, useContext, useState, useEffect } from "react";
import { getWishlist, removeWishlist } from "@/services/wishlistService"; 

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);
  const [wishlistCount, setWishlistCount] = useState(0);

  
  const fetchWishlistData = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setWishlist([]);
        setWishlistCount(0);
        return;
      }

      const data = await getWishlist();
      if (data && Array.isArray(data)) {
        setWishlist(data);
        setWishlistCount(data.length); 
      } else {
        setWishlist([]);
        setWishlistCount(0);
      }
    } catch (error) {
      console.error("Error fetching wishlist from global context:", error);
    }
  };

  
  useEffect(() => {
    fetchWishlistData();
  }, []);

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        wishlistCount,
        setWishlistCount,
        fetchWishlistData,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);