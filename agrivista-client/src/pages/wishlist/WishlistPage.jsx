import { useEffect, useState } from "react";
import { Heart, Trash2, ShoppingCart } from "lucide-react";

import {
  getWishlist,
  removeWishlist,
} from "@/services/wishlistService";

import {
  addToCart,
  addResaleToCart,
} from "@/services/cartService";

import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";

const WishlistPage = () => {
  const [products, setProducts] = useState([]);

  const { fetchWishlistData } = useWishlist();
  const { fetchCartData } = useCart();

  useEffect(() => {
    loadWishlist();
  }, []);

  const loadWishlist = async () => {
    try {
      const data = await getWishlist();
      setProducts(data);

      if (fetchWishlistData) {
        await fetchWishlistData();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleRemove = async (item) => {
    try {
      await removeWishlist(item.id);

      await loadWishlist();

      if (fetchWishlistData) {
        await fetchWishlistData();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleAddToCart = async (item) => {
    try {
      if (item.resale_listing_id) {
        await addResaleToCart(item.resale_listing_id);
      } else {
        await addToCart(item.product_id);
      }

      if (fetchCartData) {
        await fetchCartData();
      }

      alert("Added To Cart Successfully");
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">

      <div className="flex items-center gap-3 mb-8">
        <Heart className="text-red-500 fill-current" />
        <h1 className="text-3xl font-bold">
          My Wishlist
        </h1>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-20">
          <h2 className="text-2xl font-semibold text-gray-500">
            Your Wishlist is Empty
          </h2>

          <p className="text-gray-400 mt-2">
            Explore marketplace to add products
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {products.map((item) => (

            <div
              key={item.id}
              className="bg-white rounded-2xl shadow p-4 border border-slate-100 hover:shadow-lg transition"
            >

              <img
                src={
                  item.image ||
                  "https://images.unsplash.com/photo-1542838132-92c53300491e"
                }
                alt={item.product_name}
                className="w-full h-48 object-cover rounded-xl"
              />

              <div className="mt-3 flex items-center justify-between">

                <h3 className="font-bold text-xl">
                  {item.product_name}
                </h3>

                {item.resale_listing_id ? (
                  <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-semibold">
                    Resale
                  </span>
                ) : (
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                    Marketplace
                  </span>
                )}

              </div>

              <p className="text-emerald-600 font-bold mt-2 text-lg">
                ₹{item.price}
              </p>

              <div className="flex gap-2 mt-5">

                <button
                  onClick={() => handleAddToCart(item)}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl py-2 flex items-center justify-center gap-2"
                >
                  <ShoppingCart size={18} />
                  Add To Cart
                </button>

                <button
                  onClick={() => handleRemove(item)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 rounded-xl"
                >
                  <Trash2 size={18} />
                </button>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
};

export default WishlistPage;