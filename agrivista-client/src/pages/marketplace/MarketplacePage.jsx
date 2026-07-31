import { useEffect, useMemo, useState } from "react";
import { Leaf, ShieldCheck, Truck, Sparkles } from "lucide-react";

import SearchBar from "@/components/marketplace/SearchBar";
import CategorySection from "@/components/marketplace/CategorySection";
import ProductCard from "@/components/marketplace/ProductCard";
import PricingCard from "@/components/marketplace/PricingCard";
import ResaleProductCard from "@/components/marketplace/ResaleProductCard";

import { getProducts } from "@/services/productService";
import { getMarketplaceListings } from "@/services/resaleService";

const MarketplacePage = () => {
  const [products, setProducts] = useState([]);
  const [resaleProducts, setResaleProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");


  useEffect(() => {
    loadProducts();
  }, []);

const loadProducts = async () => {
    try {

        setLoading(true);

        const [farmerProducts, resaleListings] =
            await Promise.all([
                getProducts(),
                getMarketplaceListings(),
            ]);

        setProducts(
            Array.isArray(farmerProducts)
                ? farmerProducts
                : []
        );

        setResaleProducts(
            Array.isArray(resaleListings)
                ? resaleListings
                : []
        );

    } catch (error) {

        console.log(error);

        setError("Failed to load marketplace");

    } finally {

        setLoading(false);

    }
};

const handleBuyResale = (product) => {
  console.log(product);

  alert(`Buying ${product.name}`);
};

  const marketplaceStats = useMemo(() => {

    const uniqueFarmers = new Set(products.map((p) => p.farmer_name).filter(Boolean));
    
    return {
      totalProducts: products.length,
      verifiedFarmersCount: uniqueFarmers.size
    };
  }, [products]);

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return products.filter((product) => {
      const matchesQuery =
        !query ||
        [product.name, product.farmer_name, product.location, product.category_name]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(query);

      const matchesCategory =
        activeCategory === "All" ||
        product.category_name === activeCategory ||
        (activeCategory === "Organic" && product.organic);

      return matchesQuery && matchesCategory;
    });
  }, [products, searchTerm, activeCategory]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[linear-gradient(135deg,#f0fdf4_0%,#ffffff_45%,#ecfeff_100%)] flex items-center justify-center px-6 text-xl font-semibold text-slate-700">
        Loading premium marketplace...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[linear-gradient(135deg,#f0fdf4_0%,#ffffff_45%,#ecfeff_100%)] flex items-center justify-center px-6 text-xl font-semibold text-red-500">
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#f0fdf4_0%,#ffffff_45%,#ecfeff_100%)] text-slate-800">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 md:px-6 lg:px-8">
        <section className="overflow-hidden rounded-[32px] border border-white/80 bg-white/90 shadow-[0_18px_50px_-24px_rgba(15,23,42,0.35)] backdrop-blur md:p-2">
          <div className="grid gap-0 md:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-[28px] bg-linear-to-br from-emerald-600 via-green-700 to-lime-700 p-8 text-white md:p-10">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1 text-xs uppercase tracking-[0.25em] text-emerald-50">
                <Sparkles className="h-4 w-4" /> Agriculture marketplace
              </p>
              <h1 className="mt-5 max-w-xl text-4xl font-black tracking-tight md:text-5xl">Fresh farm produce, smarter buying, and better prices.</h1>
              <p className="mt-4 max-w-lg text-emerald-50/90">Browse verified crops, compare rates, and discover trusted farmers in one elegant marketplace.</p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm">
                <span className="rounded-full bg-white/12 px-4 py-2">Verified sellers</span>
                <span className="rounded-full bg-white/12 px-4 py-2">Organic options</span>
                <span className="rounded-full bg-white/12 px-4 py-2">Live inventory</span>
              </div>
            </div>

            <div className="grid gap-4 bg-slate-50 p-6 md:p-8">
              {[
                { icon: Leaf, label: "Fresh produce", value: marketplaceStats.totalProducts },
                { icon: ShieldCheck, label: "Verified farmers", value: marketplaceStats.verifiedFarmersCount },
                { icon: Truck, label: "Fast delivery", value: "24 hrs" },
              ].map(({ icon: Icon, label, value }) => (
                <article key={label} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-emerald-100 p-3 text-emerald-700"><Icon className="h-5 w-5" /></div>
                    <div>
                      <p className="text-sm text-slate-500">{label}</p>
                      <p className="text-2xl font-black text-slate-900">{value}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-[32px] border border-white/80 bg-white/90 p-6 shadow-[0_18px_50px_-24px_rgba(15,23,42,0.35)] backdrop-blur md:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-emerald-700">Better filters</p>
              <h2 className="mt-2 text-2xl font-black text-slate-900 md:text-3xl">Find the right crop faster</h2>
              <p className="mt-2 text-slate-500">Search by name, farmer, or location and refine the list by category.</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-3 md:min-w-105">
               <SearchBar value={searchTerm} onChange={setSearchTerm} /> 
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-4 rounded-[28px] bg-slate-50 p-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm text-slate-500">Showing</p>
              <p className="text-xl font-black text-slate-900">{filteredProducts.length} products</p>
            </div>
            <CategorySection activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          <PricingCard title="Today's Market Rate" price="45" change="5" />
          <PricingCard title="Contract Rate" price="42" change="2" />
          <PricingCard title="Wholesale Rate" price="40" change="3" />
        </section>
            <h2 className="text-3xl font-black mb-3"> Farmer Products</h2>

        {filteredProducts.length === 0 ? (
          <section className="rounded-[32px] border border-dashed border-slate-200 bg-white/90 p-10 text-center shadow-[0_18px_50px_-24px_rgba(15,23,42,0.35)] backdrop-blur">
            <h3 className="text-xl font-semibold text-slate-900">No products match these filters</h3>
            <p className="mt-2 text-slate-500">Try another category or search term to view more fresh items.</p>
          </section>
        ) : (
          <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </section>
        )}

          <section className="mt-14">

  <h2 className="mb-6 text-3xl font-black">
    Buyer Resale Products
  </h2>

  <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

    {resaleProducts.map((item) => (

      <ResaleProductCard
        key={item.id}
        product={item}
        onBuy={handleBuyResale}
      />

    ))}

  </div>

</section>

      </div>
    </div>
  );
};

export default MarketplacePage;