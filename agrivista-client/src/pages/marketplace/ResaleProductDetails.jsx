import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
  User,
  Package,
  MapPin,
  ShoppingCart,
  Heart,
  Sparkles,
  Truck,
  ShieldCheck,
  Clock3,
  ArrowRight,
} from "lucide-react";

import { getResaleListingById } from "@/services/resaleService";
import {
  addResaleToCart,
} from "@/services/cartService";

import {
    addResaleToWishlist
} from "@/services/wishlistService";



const ResaleProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState("");

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {
      const data = await getResaleListingById(id);
      setProduct(data);
      setSelectedImage(data.image || "");
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

const handleAddToCart = async () => {

  try {

    await addResaleToCart(
      product.id,
      quantity
    );

    alert("Added To Cart Successfully");

  } catch (error) {

    console.error(error);

    alert("Please Login First");

  }

};

const handleWishlist = async () => {

  try {

    await addResaleToWishlist(product.id);

    alert("Added To Wishlist");

  } catch (error) {

    console.error(error);

    alert("Please Login First");

  }

};




  if (loading) {
    return (
      <div className="min-h-screen bg-[linear-gradient(135deg,#f0fdf4_0%,#ffffff_45%,#ecfeff_100%)] flex items-center justify-center px-6">
        <div className="rounded-3xl border border-emerald-100 bg-white/90 p-10 text-center shadow-2xl backdrop-blur">
          <div className="mx-auto mb-4 h-14 w-14 animate-pulse rounded-full bg-emerald-100" />
          <h2 className="text-2xl font-semibold text-slate-800">Loading details...</h2>
          <p className="mt-2 text-slate-500">Preparing the resale product view for you.</p>
        </div>
      </div>
    );
  }

  const handleBuyNow = () => {
 console.log("BUY NOW PRODUCT =", product);
    navigate("/resale-checkout", {
        state: {
            items: [
                {
                    ...product,
                    resale_listing_id: product.id,
                    quantity,
                },
            ],
            fromCart: false,
        },
    });

};

  if (!product) {
    return (
      <div className="min-h-screen bg-[linear-gradient(135deg,#f0fdf4_0%,#ffffff_45%,#ecfeff_100%)] flex items-center justify-center px-6">
        <div className="rounded-3xl border border-red-100 bg-white/95 p-10 text-center shadow-2xl">
          <h2 className="text-2xl font-semibold text-red-500">Product Not Found</h2>
          <p className="mt-2 text-slate-500">This resale product is unavailable right now. Please try another listing.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#f0fdf4_0%,#ffffff_45%,#ecfeff_100%)] py-10 text-slate-800">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 md:px-6 lg:px-8">
        
        {/* Header */}
        <header className="rounded-[28px] border border-white/70 bg-white/85 p-6 shadow-[0_18px_50px_-24px_rgba(15,23,42,0.35)] backdrop-blur md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
                <Sparkles className="h-4 w-4" /> Buyer Resale Product
              </p>
              <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-900 md:text-4xl">{product.name}</h1>
              <p className="mt-3 max-w-2xl text-slate-600">Explore premium quality, standard rates, and verified resale details in one elegant experience.</p>
            </div>
            <div className="grid gap-3 rounded-3xl bg-slate-50 p-4 text-sm text-slate-700 sm:grid-cols-2 md:min-w-80">
              <div><p className="text-slate-500">Availability</p><p className="text-xl font-bold text-emerald-600">In Stock</p></div>
              <div><p className="text-slate-500">Listing Type</p><p className="text-xl font-bold text-slate-900">Resale</p></div>
            </div>
          </div>
        </header>

        {/* Main Content Split */}
        <div className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
          
          {/* Left Section: Images & Quality Highlights */}
          <section className="rounded-[32px] border border-white/80 bg-white/90 p-6 shadow-[0_18px_50px_-24px_rgba(15,23,42,0.35)] backdrop-blur md:p-8">
            <div className="rounded-[28px] bg-linear-to-br from-emerald-50 via-white to-amber-50 p-4 shadow-inner">
              <img src={selectedImage || product.image || "https://images.unsplash.com/photo-1542838132-92c53300491e"} alt={product.name} className="h-125 w-full rounded-[24px] object-cover shadow-lg" />
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              {[product.image, product.image].map((image, index) => (
                <button
                  type="button"
                  key={`${image}-${index}`}
                  onClick={() => setSelectedImage(image || "https://images.unsplash.com/photo-1542838132-92c53300491e")}
                  className={`overflow-hidden rounded-2xl border p-1 transition ${selectedImage === image ? "border-emerald-500 ring-2 ring-emerald-100" : "border-slate-200 hover:border-emerald-300"}`}
                >
                  <img src={image || "https://images.unsplash.com/photo-1542838132-92c53300491e"} alt={`${product.name} preview ${index + 1}`} className="h-20 w-20 rounded-[16px] object-cover" />
                </button>
              ))}
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                { icon: Truck, label: "Fast Shipping", text: "Dispatched securely within 24-48 hours" },
                { icon: ShieldCheck, label: "Verified Seller", text: "Listed by a verified marketplace user" },
                { icon: Clock3, label: "Immediate Deal", text: "Ready stock available for instant order" },
              ].map(({ icon: Icon, label, text }) => (
                <article key={label} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-sm">
                  <div className="flex items-start gap-3">
                    <div className="rounded-2xl bg-emerald-100 p-2 text-emerald-700"><Icon className="h-4 w-4" /></div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{label}</p>
                      <p className="mt-1 text-sm text-slate-500">{text}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Right Section: Core Info & Purchasing */}
          <section className="rounded-[32px] border border-emerald-100 bg-white/90 p-6 shadow-[0_18px_50px_-24px_rgba(15,23,42,0.35)] backdrop-blur md:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">Resale Deal</span>
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">Verified Stock</span>
            </div>
            <h2 className="mt-5 text-3xl font-black text-slate-900 md:text-4xl">{product.name}</h2>
            
            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-slate-600">
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2"><User className="h-4 w-4 text-emerald-600" /> Seller: {product.seller_name}</span>
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2"><MapPin className="h-4 w-4 text-emerald-600" /> {product.location}</span>
            </div>

            {/* Price & Stock Card */}
            <div className="mt-6 rounded-[28px] bg-linear-to-r from-emerald-600 to-green-700 p-5 text-white shadow-xl">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-emerald-100">Price</p>
                  <p className="mt-2 text-4xl font-black">₹{product.price_per_unit}</p>
                  <p className="mt-1 text-sm text-emerald-100">per {product.unit || "unit"}</p>
                </div>
                <div className="rounded-2xl bg-white/10 px-4 py-3 text-right text-sm text-emerald-50">
                  <p className="font-semibold">Available Stock</p>
                  <p>{product.available_quantity} {product.unit} remaining</p>
                </div>
              </div>
            </div>

            {/* Description Display */}
            <div className="mt-6">
              <h3 className="font-bold text-lg text-slate-900">Description</h3>
              <p className="mt-2 text-slate-600 leading-7">{product.description || "No description provided by the seller."}</p>
            </div>

            {/* Quantity Counter Box */}
            <div className="mt-8 rounded-[28px] border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-lg font-bold text-slate-900">Select quantity</p>
                  <p className="text-sm text-slate-500">Adjust the quantity before checkout.</p>
                </div>
                <div className="flex items-center gap-3 rounded-full bg-white p-1 shadow-sm">
                  <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} className="h-10 w-10 rounded-full bg-slate-100 text-xl font-semibold text-slate-700 hover:bg-slate-200">-</button>
                  <span className="min-w-10 text-center text-lg font-bold text-slate-900">{quantity}</span>
                  <button type="button" onClick={() => setQuantity(quantity + 1)} className="h-10 w-10 rounded-full bg-slate-100 text-xl font-semibold text-slate-700 hover:bg-slate-200">+</button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-4 text-base font-semibold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-700" onClick={handleAddToCart}>
                <ShoppingCart className="h-4 w-4" /> Add to cart
              </button>
              <button onClick={handleBuyNow} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-orange-500 px-5 py-4 text-base font-semibold text-white shadow-lg shadow-amber-200 transition hover:bg-orange-600 sm:col-span-1">
                Buy now <ArrowRight className="h-4 w-4" />
              </button>
         <button
        onClick={handleWishlist}
        className="inline-flex items-center justify-center gap-2 rounded-2xl bg-red-500 px-5 py-4 text-base font-semibold text-white shadow-lg shadow-pink-200 transition hover:bg-red-600"
>
    <Heart className="h-4 w-4" />
    Add To Wishlist
</button>
            </div>

          </section>
        </div>

      </div>
    </div>
  );
};

export default ResaleProductDetails;