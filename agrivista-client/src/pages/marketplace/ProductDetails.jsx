import { useEffect, useState } from "react";
import { useParams,useNavigate } from "react-router-dom";
import {
  Star,
  MapPin,
  User,
  ShoppingCart,
  Truck,
  ShieldCheck,
  Leaf,
  Sparkles,
  BadgeCheck,
  Clock3,
  ArrowRight,
} from "lucide-react";

import { getProductById, getRelatedProducts, } from "@/services/productService";
import { createContract } from "@/services/contractService";
import { addToCart } from "@/services/cartService";
import { useCart } from "@/context/CartContext";
import { getProductRating, getProductReviews, addReview } from "@/services/reviewService";
import {
  createMarketplacePayment,
  verifyMarketplacePayment,
} from "@/services/paymentService";

import {
  placeOrder,
} from "@/services/orderService";


const ProductDetails = () => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [ratingData, setRatingData] = useState(null);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState("");
  const [showContractForm, setShowContractForm] = useState(false);
  const [contractQuantity, setContractQuantity] = useState(1);
  const [contractPrice, setContractPrice] = useState(product?.price || 0);
  const [tokenAmount, setTokenAmount] = useState(0);
  const [contractMessage, setContractMessage] = useState("");

  const { setCartCount } = useCart();
  const averageRating = Number(ratingData?.average_rating || 0);
  const reviewCount = Number(ratingData?.total_reviews || 0);

  const navigate = useNavigate();

  useEffect(() => {
    loadProduct();
    loadRating();
    loadReviews();
  }, [id]);

  const loadProduct = async () => {
    try {
      
      const data = await getProductById(id);
      setProduct(data);
      setSelectedImage(data.image || "");

      if (data?.category_id && data?.id) {
        const related = await getRelatedProducts(data.category_id, data.id);
        setRelatedProducts(related || []);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const loadRating = async () => {
    try {
      const data = await getProductRating(id);
      setRatingData(data);
    } catch (error) {
      console.error(error);
    }
  };

  const loadReviews = async () => {
    try {
      const data = await getProductReviews(id);
      setReviews(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleReviewSubmit = async () => {
    try {
      await addReview({
        product_id: product.id,
        rating,
        review: reviewText,
      });
      setReviewText("");
      setRating(5);
      await loadReviews();
      alert("Review Added Successfully");
    } catch (error) {
      console.error(error);
      alert("Review Failed");
    }
  };

  const handleAddToCart = async () => {
    try {
      for (let i = 0; i < quantity; i++) {
        await addToCart(product.id);
      }
      setCartCount((prev) => prev + quantity);
      alert("Added To Cart Successfully");
    } catch (error) {
      console.error(error);
      alert("Failed To Add Cart");
    }
  };

  const handleBuyNow = () => {

    navigate("/checkout", {

        state: {

            items: [

                {

                    product,

                    quantity,

                },

            ],

            fromCart: false,

        },

    });

};

  const handleCreateContract = async () => {
    if (!product) return;

    try {
      setContractMessage("");

      if (contractQuantity < 1) {
        setContractMessage("Quantity must be at least 1.");
        return;
      }

      if (!contractPrice || Number(contractPrice) <= 0) {
        setContractMessage("Contract price must be greater than zero.");
        return;
      }

      if (!tokenAmount || Number(tokenAmount) < 0) {
        setContractMessage("Token amount must be greater than or equal to zero.");
        return;
      }

      await createContract({
        farmer_id: product.farmer_id,
        product_id: product.id,
        quantity: contractQuantity,
        contract_price: contractPrice,
        token_amount: tokenAmount,
      });

      setContractMessage("Contract request submitted successfully.");
      setShowContractForm(false);
    } catch (error) {
      console.error(error);
      setContractMessage("Failed to submit contract request.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[linear-gradient(135deg,#f0fdf4_0%,#ffffff_45%,#ecfeff_100%)] flex items-center justify-center px-6">
        <div className="rounded-3xl border border-emerald-100 bg-white/90 p-10 text-center shadow-2xl backdrop-blur">
          <div className="mx-auto mb-4 h-14 w-14 animate-pulse rounded-full bg-emerald-100" />
          <h2 className="text-2xl font-semibold text-slate-800">Loading premium details...</h2>
          <p className="mt-2 text-slate-500">Preparing the freshest product view for you.</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[linear-gradient(135deg,#f0fdf4_0%,#ffffff_45%,#ecfeff_100%)] flex items-center justify-center px-6">
        <div className="rounded-3xl border border-red-100 bg-white/95 p-10 text-center shadow-2xl">
          <h2 className="text-2xl font-semibold text-slate-800">Product not found</h2>
          <p className="mt-2 text-slate-500">This product is unavailable right now. Please try another listing.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#f0fdf4_0%,#ffffff_45%,#ecfeff_100%)] py-10 text-slate-800">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 md:px-6 lg:px-8">
        <header className="rounded-[28px] border border-white/70 bg-white/85 p-6 shadow-[0_18px_50px_-24px_rgba(15,23,42,0.35)] backdrop-blur md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
                <Sparkles className="h-4 w-4" /> Premium marketplace view
              </p>
              <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-900 md:text-4xl">{product.name}</h1>
              <p className="mt-3 max-w-2xl text-slate-600">Explore freshness, quality, and trusted farming details in one elegant product experience.</p>
            </div>
            <div className="grid gap-3 rounded-3xl bg-slate-50 p-4 text-sm text-slate-700 sm:grid-cols-3 md:min-w-104">
              <div><p className="text-slate-500">Rating</p><p className="text-xl font-bold text-slate-900">{averageRating.toFixed(1)}</p></div>
              <div><p className="text-slate-500">Reviews</p><p className="text-xl font-bold text-slate-900">{reviewCount}</p></div>
              <div><p className="text-slate-500">Availability</p><p className="text-xl font-bold text-emerald-600">In Stock</p></div>
            </div>
          </div>
        </header>

        <div className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
          <section className="rounded-[32px] border border-white/80 bg-white/90 p-6 shadow-[0_18px_50px_-24px_rgba(15,23,42,0.35)] backdrop-blur md:p-8">
            <div className="rounded-[28px] bg-linear-to-br from-emerald-50 via-white to-amber-50 p-4 shadow-inner">
              <img src={selectedImage || product.image} alt={product.name} className="h-125 w-full rounded-[24px] object-cover shadow-lg" />
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              {[product.image, product.image, product.image, product.image].map((image, index) => (
                <button
                  type="button"
                  key={`${image}-${index}`}
                  onClick={() => setSelectedImage(image)}
                  className={`overflow-hidden rounded-2xl border p-1 transition ${selectedImage === image ? "border-emerald-500 ring-2 ring-emerald-100" : "border-slate-200 hover:border-emerald-300"}`}
                >
                  <img src={image} alt={`${product.name} preview ${index + 1}`} className="h-20 w-20 rounded-[16px] object-cover" />
                </button>
              ))}
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                { icon: Leaf, label: "Organic quality", text: product.organic ? "Certified organic produce" : "Naturally sourced produce" },
                { icon: Truck, label: "Fast delivery", text: "Fresh dispatch within 24 hours" },
                { icon: ShieldCheck, label: "Quality checked", text: "Inspected for farm standards" },
                { icon: Clock3, label: "Harvest ready", text: "Picked and packed for immediate delivery" },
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

          <section className="rounded-[32px] border border-emerald-100 bg-white/90 p-6 shadow-[0_18px_50px_-24px_rgba(15,23,42,0.35)] backdrop-blur md:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">Fresh pick</span>
              {product.organic && <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-green-700">Organic</span>}
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">Farm verified</span>
            </div>
            <h2 className="mt-5 text-3xl font-black text-slate-900 md:text-4xl">{product.name}</h2>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-slate-600">
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2"><User className="h-4 w-4 text-emerald-600" /> {product.farmer_name}</span>
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2"><MapPin className="h-4 w-4 text-emerald-600" /> {product.location}</span>
            </div>
            <div className="mt-5 flex items-center gap-3 rounded-3xl bg-amber-50/80 px-4 py-3 text-slate-700">
              <div className="flex items-center gap-1 text-amber-500">{Array.from({ length: 5 }).map((_, index) => <Star key={index} className={`h-4 w-4 ${index < Math.round(averageRating) ? "fill-current" : "text-amber-200"}`} />)}</div>
              <span className="text-sm font-semibold">{averageRating.toFixed(1)} average</span>
              <span className="text-sm text-slate-500">({reviewCount} reviews)</span>
            </div>
            <div className="mt-6 rounded-[28px] bg-linear-to-r from-emerald-600 to-green-700 p-5 text-white shadow-xl">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-emerald-100">Price</p>
                  <p className="mt-2 text-4xl font-black">{product.price}</p>
                  <p className="mt-1 text-sm text-emerald-100">per {product.unit || "unit"}</p>
                </div>
                <div className="rounded-2xl bg-white/10 px-4 py-3 text-right text-sm text-emerald-50">
                  <p className="font-semibold">In stock</p>
                  <p>{product.stock} units available</p>
                </div>
              </div>
            </div>
            <p className="mt-6 text-slate-600 leading-7">{product.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">Category: {product.category_name}</span>
              <span className="rounded-full bg-sky-50 px-3 py-2 text-sm font-semibold text-sky-700">Quantity: {product.quantity}</span>
              <span className="rounded-full bg-violet-50 px-3 py-2 text-sm font-semibold text-violet-700">Unit: {product.unit}</span>
              <span className="rounded-full bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-700">Freshness: Premium</span>
            </div>
            <div className="mt-8 rounded-[28px] border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-lg font-bold text-slate-900">Select quantity</p>
                  <p className="text-sm text-slate-500">Adjust the quantity before adding to cart.</p>
                </div>
                <div className="flex items-center gap-3 rounded-full bg-white p-1 shadow-sm">
                  <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} className="h-10 w-10 rounded-full bg-slate-100 text-xl font-semibold text-slate-700 hover:bg-slate-200">-</button>
                  <span className="min-w-10 text-center text-lg font-bold text-slate-900">{quantity}</span>
                  <button type="button" onClick={() => setQuantity(quantity + 1)} className="h-10 w-10 rounded-full bg-slate-100 text-xl font-semibold text-slate-700 hover:bg-slate-200">+</button>
                </div>
              </div>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <button onClick={handleAddToCart} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-4 text-base font-semibold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-700"><ShoppingCart className="h-4 w-4" />Add to cart</button>
             <button onClick={handleBuyNow}  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-amber-500 px-5 py-4 text-base font-semibold text-white shadow-lg shadow-amber-200 transition hover:bg-amber-600">Buy now <ArrowRight className="h-4 w-4" /></button>
              <button onClick={() => setShowContractForm((prev) => !prev)} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-violet-600 px-5 py-4 text-base font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700">Create Contract</button>
            </div>
            {showContractForm && (
              <div className="mt-6 rounded-[28px] border border-slate-200 bg-slate-50 p-6 shadow-sm">
                <h3 className="text-xl font-semibold text-slate-900">Contract Request</h3>
                <p className="mt-2 text-sm text-slate-500">Send a contract request to the farmer for this product.</p>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  <label className="space-y-2 text-sm text-slate-700">
                    Quantity
                    <input
                      type="number"
                      min="1"
                      value={contractQuantity}
                      onChange={(e) => setContractQuantity(Number(e.target.value))}
                      className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-400"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-slate-700">
                    Contract Price
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={contractPrice}
                      onChange={(e) => setContractPrice(e.target.value)}
                      className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-400"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-slate-700">
                    Token Amount
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={tokenAmount}
                      onChange={(e) => setTokenAmount(e.target.value)}
                      className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-400"
                    />
                  </label>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    onClick={handleCreateContract}
                    className="rounded-2xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-violet-700"
                  >
                    Send Contract Request
                  </button>
                  <button
                    onClick={() => setShowContractForm(false)}
                    className="rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                </div>
                {contractMessage && <p className="mt-4 text-sm text-red-600">{contractMessage}</p>}
              </div>
            )}
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                { icon: ShieldCheck, title: "Trusted", text: "Verified farmer listing" },
                { icon: Truck, title: "Fast", text: "24-hour dispatch" },
                { icon: BadgeCheck, title: "Fresh", text: "Quality assurance" },
              ].map(({ icon: Icon, title, text }) => (
                <article key={title} className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
                  <Icon className="h-5 w-5 text-emerald-600" />
                  <p className="mt-3 text-sm font-semibold text-slate-800">{title}</p>
                  <p className="mt-1 text-xs text-slate-500">{text}</p>
                </article>
              ))}
            </div>
          </section>
        </div>

        <div className="grid gap-8 xl:grid-cols-[1fr_0.82fr]">
          <section className="rounded-[32px] border border-white/80 bg-white/90 p-6 shadow-[0_18px_50px_-24px_rgba(15,23,42,0.35)] backdrop-blur md:p-8">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-emerald-700">Product story</p>
                <h3 className="mt-2 text-2xl font-bold text-slate-900">Why it stands out</h3>
              </div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">Premium freshness</span>
            </div>
            <p className="text-slate-600 leading-7">{product.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">{["Organic sourcing", "Farm fresh", "Fast delivery", "Quality checked", "Seasonal harvest"].map((item) => <span key={item} className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">{item}</span>)}</div>
          </section>

          <section className="rounded-[32px] border border-white/80 bg-white/90 p-6 shadow-[0_18px_50px_-24px_rgba(15,23,42,0.35)] backdrop-blur md:p-8">
            <p className="text-sm uppercase tracking-[0.25em] text-emerald-700">Specifications</p>
            <h3 className="mt-2 text-2xl font-bold text-slate-900">Quick details</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">{[["Category", product.category_name], ["Stock", product.stock], ["Organic", product.organic ? "Yes" : "No"], ["Quantity", product.quantity], ["Unit", product.unit], ["Location", product.location]].map(([label, value]) => <article key={label} className="rounded-3xl border border-slate-200 bg-slate-50 p-4"><p className="text-xs uppercase tracking-[0.2em] text-slate-500">{label}</p><p className="mt-2 text-base font-semibold text-slate-800">{value}</p></article>)}</div>
          </section>
        </div>

        <section className="rounded-[32px] bg-linear-to-r from-emerald-600 to-green-700 p-6 text-white shadow-[0_18px_50px_-24px_rgba(22,163,74,0.45)] md:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-emerald-100">Farmer profile</p>
              <h3 className="mt-3 text-2xl font-bold">{product.farmer_name}</h3>
              <p className="mt-2 text-emerald-50">{product.location} 📍 Verified farm partner 🤝 Organic-friendly farming 🌱 </p>
            </div>
            <div className="flex flex-wrap gap-3 text-sm"><span className="rounded-full bg-white/15 px-4 py-2">Verified farmer</span><span className="rounded-full bg-white/15 px-4 py-2">Organic produce</span><span className="rounded-full bg-white/15 px-4 py-2">Local sourcing</span></div>
          </div>
        </section>

        <section className="rounded-[32px] border border-white/80 bg-white/90 p-6 shadow-[0_18px_50px_-24px_rgba(15,23,42,0.35)] backdrop-blur md:p-8">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-emerald-700">Customer reviews</p>
              <h3 className="mt-2 text-2xl font-bold text-slate-900">What buyers are saying</h3>
            </div>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">{reviews.length} reviews</span>
          </div>
          <article className="rounded-[28px] border border-slate-200 bg-slate-50 p-5 shadow-sm">
            <h4 className="text-lg font-semibold text-slate-900">Write a review</h4>
            <p className="mt-1 text-sm text-slate-500">Share how this product performed for your farm or household.</p>
            <div className="mt-4 flex gap-2">{[1,2,3,4,5].map((star) => <Star key={star} onClick={() => setRating(star)} className={`h-7 w-7 cursor-pointer ${star <= rating ? "fill-amber-400 text-amber-400" : "text-slate-300"}`} />)}</div>
            <textarea value={reviewText} onChange={(e) => setReviewText(e.target.value)} rows="4" placeholder="Describe freshness, taste, quality, or delivery experience..." className="mt-4 w-full rounded-2xl border border-slate-200 bg-white p-3 text-sm text-slate-700 outline-none ring-0 transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100" />
            <button onClick={handleReviewSubmit} className="mt-4 rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-700">Submit review</button>
          </article>
          <div className="mt-6 space-y-4">{reviews.length === 0 ? <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-slate-500">No reviews yet. Be the first to share your experience.</div> : reviews.map((review) => <article key={review.id} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm"><div className="flex flex-wrap items-start justify-between gap-3"><div><h4 className="text-base font-semibold text-slate-900">{review.buyer_name}</h4><p className="text-xs uppercase tracking-[0.2em] text-slate-500">Verified buyer</p></div><div className="flex items-center gap-1 text-amber-400">{"?".repeat(review.rating)}</div></div><p className="mt-3 text-slate-600">{review.review}</p><p className="mt-3 text-xs text-slate-400">{new Date(review.created_at).toLocaleDateString()}</p></article>)}</div>
        </section>

        <section className="rounded-[32px] border border-white/80 bg-white/90 p-6 shadow-[0_18px_50px_-24px_rgba(15,23,42,0.35)] backdrop-blur md:p-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-emerald-700">Related products</p>
              <h3 className="mt-2 text-2xl font-bold text-slate-900">You might also like</h3>
            </div>
            <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">Live backend data</span>
          </div>

          {relatedProducts.length === 0 ? (
            <div className="mt-6 rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-slate-500">
              No related products found for this category yet.
            </div>
          ) : (
            <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {relatedProducts.map((item) => (
                <article
  key={item.id}
  onClick={() =>
    navigate(`/product/${item.id}`)
  }
  className="
  overflow-hidden
  rounded-[28px]
  border
  border-slate-200
  bg-slate-50
  shadow-sm
  transition
  duration-200
  hover:-translate-y-1
  hover:shadow-xl
  cursor-pointer
  "
>
                  <img src={item.image} alt={item.name} className="h-44 w-full object-cover" />
                  <div className="p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-emerald-700">{item.category_name || "Fresh produce"}</p>
                    <h4 className="mt-2 text-lg font-bold text-slate-900">{item.name}</h4>
                    <p className="mt-1 text-sm text-slate-500">{item.farmer_name || item.location}</p>
                    <div className="mt-4 flex items-center justify-between gap-3">
                      <span className="text-lg font-black text-emerald-700">₹{item.price}</span>

                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default ProductDetails;
