import { createContext, useContext, useState, useEffect } from "react";
import { getCart } from "@/services/cartService"; 

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [cartCount, setCartCount] = useState(0);

 
  const fetchCartData = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setCart([]);
        setCartCount(0);
        return;
      }
      
      const cartItems = await getCart();
      if (cartItems && Array.isArray(cartItems)) {
        setCart(cartItems);
        
        const totalCount = cartItems.reduce((total, item) => total + (Number(item.quantity) || 1), 0);
        setCartCount(totalCount);
      } else {
        setCart([]);
        setCartCount(0);
      }
    } catch (error) {
      console.error("Error fetching cart from DB:", error);
    }
  };


  useEffect(() => {
    fetchCartData();
  }, []);

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        cartCount,
        setCartCount,
        fetchCartData,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);