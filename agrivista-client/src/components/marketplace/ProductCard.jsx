import { Star, Leaf, ShoppingCart, Heart } from "lucide-react";
import { addToCart } from "@/services/cartService";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/context/CartContext"; 

import { addToWishlist } from "@/services/wishlistService"; 
import { useWishlist } from "@/context/WishlistContext"; 

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { fetchCartData } = useCart(); 
  
  const { fetchWishlistData } = useWishlist(); 

  const averageRating = Number(product?.average_rating || 0);
  const reviewCount = Number(product?.total_reviews || 0);

  const handleAddToCart = async () => {
    try {
      await addToCart(product.id);
      
      
      if (fetchCartData) await fetchCartData(); 
      
      alert("Added To Cart Successfully");
    } catch (error) {
      console.error(error);
      alert("Please Login First");
    }
  };

  const handleWishlist = async () => {
    try {
      await addToWishlist(product.id);
      
      
      if (fetchWishlistData) await fetchWishlistData(); 
      
      alert("Added To Wishlist");
    } catch (error) {
      console.error(error);
      alert("Please Login First");
    }
  };

  return (
    <article className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_18px_45px_-30px_rgba(15,23,42,0.35)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_24px_60px_-28px_rgba(22,163,74,0.35)]">
      <div className="relative overflow-hidden">
        <img
          src={product.image || "https://images.unsplash.com/photo-1542838132-92c53300491e"}
          alt={product.name}
          onClick={() => navigate(`/product/${product.id}`)}
          className="h-52 w-full cursor-pointer object-cover transition duration-300 group-hover:scale-105"
        />
        {product.organic && (
          <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-emerald-600/95 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-lg">
            <Leaf className="h-3.5 w-3.5" /> Organic
          </span>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-emerald-700">Fresh produce</p>
            <h3 className="mt-2 text-xl font-black text-slate-900">{product.name}</h3>
          </div>
          <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">In stock</span>
        </div>

        <p className="mt-3 text-sm text-slate-500">Farmer: {product.farmer_name}</p>
        <p className="text-sm text-slate-400">{product.location}</p>

        <div className="mt-4 flex items-center justify-between gap-2 rounded-2xl bg-slate-50 p-3">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Price</p>
            <p className="text-xl font-black text-emerald-700">₹{product.price}</p>
          </div>
          <div className="text-right text-xs text-slate-500">
            <p>Stock</p>
            <p className="text-sm font-semibold text-slate-800">{product.stock}</p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-amber-700">
            <Star className="h-4 w-4 fill-current" />
            {averageRating.toFixed(1)}
          </span>
          <span>{reviewCount} reviews</span>
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-700"
        >
          <ShoppingCart className="h-4 w-4" /> Add to cart
        </button>
        <button
          type="button"
          onClick={handleWishlist}
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-red-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-pink-200 transition hover:bg-green-600"
        >
          <Heart className="h-4 w-4 " /> Add to wishlist
        </button>
      </div>
    </article>
  );
};

export default ProductCard;