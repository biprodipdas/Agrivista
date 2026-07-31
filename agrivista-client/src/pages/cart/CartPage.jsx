import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/context/CartContext"; 
import { removeCartItem, updateCartQuantity } from "@/services/cartService";

const CartPage = () => {
  const navigate = useNavigate();
  
 
  const { cart = [], fetchCartData } = useCart() || {};

  useEffect(() => {
       if(fetchCartData){
        fetchCartData();
    }
  }, [fetchCartData]);

 
        

  const handleRemove = async (id) => {
    try {
      await removeCartItem(id);
      if (fetchCartData) await fetchCartData(); 
    } catch (error) {
      console.error(error);
    }
  };

  const handleQuantityChange = async (cartId, quantity) => {
    if (quantity < 1) return;
    try {
      await updateCartQuantity(cartId, quantity);
      if (fetchCartData) await fetchCartData(); 
    } catch (error) {
      console.error(error);
    }
  };

const handleCheckout = () => {

    const resaleItems =
        cart.filter(
            item => item.product_type === "resale"
        );

    const marketplaceItems =
        cart.filter(
            item => item.product_type === "marketplace"
        );

  

    if (
        resaleItems.length > 0 &&
        marketplaceItems.length > 0
    ) {

        alert(
            "Marketplace and Resale products cannot be checked out together."
        );

        return;
    }

    if (resaleItems.length > 0) {

        navigate("/resale-checkout", {

            state: {

                items: resaleItems,

                fromCart: true,

            },

        });

        return;

    }

    navigate("/checkout", {

        state: {

            type: "marketplace",

            items: marketplaceItems,

            fromCart: true,

        },

    });

};

  const total = Array.isArray(cart)
    ? cart.reduce((sum, item) => sum + Number(item?.price || 0) * Number(item?.quantity || 1), 0)
    : 0;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">My Cart</h1>

      {!cart || cart.length === 0 ? (
        <div className="text-center py-20">
          <h2 className="text-3xl font-bold">Your Cart Is Empty</h2>
          <p className="text-gray-500 mt-3">Add products from marketplace</p>
        </div>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="bg-white p-5 rounded-xl shadow flex justify-between items-center"
            >
              <div className="flex items-start gap-4">

  <img
    src={
      item.image ||
      "https://images.unsplash.com/photo-1542838132-92c53300491e"
    }
    alt={item.product_name}
    
    className="w-24 h-24 rounded-xl object-cover"
  />

  <div>

{item.product_type === "resale" ? (
    <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs">
        Resale Product
    </span>
) : (
    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">
        Marketplace Product
    </span>
)}

    <h3 className="text-lg font-bold mt-2">
      {item.product_name || "Product"}
    </h3>

    <p className="text-green-600 font-bold text-lg">
      ₹{item.price}
    </p>

    <div className="flex items-center gap-3 mt-3">

      <button
        onClick={() =>
          handleQuantityChange(
            item.id,
            Number(item.quantity) - 1
          )
        }
        className="bg-gray-200 px-3 py-1 rounded"
      >
        -
      </button>

      <span className="font-semibold">
        {item.quantity}
      </span>

      <button
        onClick={() =>
          handleQuantityChange(
            item.id,
            Number(item.quantity) + 1
          )
        }
        className="bg-gray-200 px-3 py-1 rounded"
      >
        +
      </button>

    </div>

  </div>

</div>

              <button
                onClick={() => handleRemove(item.id)}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
              >
                Remove
              </button>
            </div>
          ))}

          <div className="mt-8 p-6 bg-white rounded-xl shadow">
            <h2 className="text-2xl font-bold">Total: ₹{total}</h2>
            <button
              onClick={handleCheckout}
              className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold"
            >
              Place Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;