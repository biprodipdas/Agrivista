import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next"; 
import BuyerSidebar from "@/components/buyer/BuyerSidebar";
import { Menu } from "lucide-react";
import {
  getBuyerResaleListings,
  deleteResaleListing,
} from "@/services/resaleService";

const BuyerResaleListings = () => {
  const { t } = useTranslation(); 
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    loadListings();
  }, []);

  const loadListings = async () => {
    try {
      const data = await getBuyerResaleListings();
      setListings(data || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const ok = window.confirm(
      t("confirm_delete_listing", "Delete this listing?")
    );
    if (!ok) return;

    try {
      await deleteResaleListing(id);
      loadListings();
    } catch (err) {
      console.log(err);
      alert(t("delete_failed", "Delete Failed"));
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 w-full">
      <div
        className={`fixed inset-y-0 left-0 z-50 transform ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:relative md:translate-x-0 transition-transform bg-white`}
      >
        <BuyerSidebar />
      </div>

      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <main className="flex-1 p-8">
        <div className="flex items-center gap-3 mb-8">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="md:hidden cursor-pointer"
          >
            <Menu />
          </button>
          <div>
            <h1 className="text-3xl font-bold">
              {t("my_resale_listings", "My Resale Listings")}
            </h1>
            <p className="text-slate-500">
              {t("manage_resale_products", "Manage your resale products")}
            </p>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20">
            {t("loading", "Loading...")}
          </div>
        ) : listings.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center border">
            {t("no_resale_listings", "No Resale Listings Found")}
          </div>
        ) : (
          <div>
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {listings.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
                >
                  {/* Image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-52 object-cover"
                  />

                  {/* Body */}
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <h2 className="text-xl font-bold">{item.name}</h2>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          item.status === "Available"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {t(item.status?.toLowerCase(), item.status)}
                      </span>
                    </div>

                    <p className="text-sm text-slate-500 mt-1">
                      {item.category_name}
                    </p>

                    <div className="mt-5 space-y-2">
                      <div className="flex justify-between">
                        <span>{t("quantity", "Quantity")}</span>
                        <b>
                          {item.available_quantity} {item.unit}
                        </b>
                      </div>
                      <div className="flex justify-between">
                        <span>{t("price", "Price")}</span>
                        <b>₹{item.price_per_unit}</b>
                      </div>
                    </div>

                    {item.description && (
                      <div className="mt-4">
                        <p className="text-sm text-slate-600 line-clamp-3">
                          {item.description}
                        </p>
                      </div>
                    )}

                    {/* Buttons */}
                    <div className="grid grid-cols-2 gap-3 mt-6">
                      <Link
                        to={`/buyer/resale/edit/${item.id}`}
                        className="bg-amber-500 hover:bg-amber-600 text-white rounded-xl py-2 text-center font-semibold transition cursor-pointer"
                      >
                        {t("edit", "Edit")}
                      </Link>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="bg-red-500 hover:bg-red-600 text-white rounded-xl py-2 font-semibold transition cursor-pointer"
                      >
                        {t("delete", "Delete")}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default BuyerResaleListings;