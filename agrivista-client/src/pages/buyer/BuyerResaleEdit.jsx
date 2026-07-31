import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next"; // 🌐 Translation Hook
import BuyerSidebar from "@/components/buyer/BuyerSidebar";
import { Menu, Loader2, ChevronLeft } from "lucide-react";
import {
  getResaleListingById,
  updateResaleListing,
} from "@/services/resaleService";

const BuyerResaleEdit = () => {
  const { t } = useTranslation(); // 🌐 Translation Function
  const { id } = useParams();
  const navigate = useNavigate();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    quantity: "",
    available_quantity: "",
    price_per_unit: "",
    description: "",
    status: "Available",
  });

  useEffect(() => {
    loadListing();
  }, []);

  const loadListing = async () => {
    try {
      const listing = await getResaleListingById(id);
      setFormData({
        quantity: listing.quantity,
        available_quantity: listing.available_quantity,
        price_per_unit: listing.price_per_unit,
        description: listing.description || "",
        status: listing.status || "Available",
      });
    } catch (error) {
      console.log(error);
      alert(t("failed_to_load_listing", "Failed to load listing."));
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      await updateResaleListing(id, {
        quantity: Number(formData.quantity),
        available_quantity: Number(formData.quantity),
        price_per_unit: Number(formData.price_per_unit),
        description: formData.description,
        status: formData.status,
      });
      alert(t("listing_updated_success", "Listing Updated Successfully"));
      navigate("/buyer/resale");
    } catch (error) {
      console.log(error);
      alert(t("failed_to_update_listing", "Failed To Update Listing"));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen bg-[#f8fafc]">
        <div className="fixed inset-y-0 left-0 z-50 md:relative bg-white">
          <BuyerSidebar />
        </div>
        <main className="flex-1 flex flex-col justify-center items-center gap-2">
          <Loader2 className="animate-spin text-emerald-600" size={28} />
          <p className="text-slate-400 text-sm font-medium">
            {t("loading_listing", "Loading Listing...")}
          </p>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#f8fafc] w-full text-slate-800">
      {/* Sidebar Navigation */}
      <div
        className={`fixed inset-y-0 left-0 z-50 transform ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:relative md:translate-x-0 transition-transform bg-white`}
      >
        <BuyerSidebar />
      </div>

      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/15 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content Area */}
      <main className="flex-1 px-4 py-8 md:p-12 max-w-4xl mx-auto w-full">
        {/* Header */}
        <div className="flex items-center justify-between mb-10 pb-5 border-b border-slate-200/60">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="md:hidden p-2 rounded-lg bg-white shadow-xs text-slate-600 cursor-pointer"
            >
              <Menu size={20} />
            </button>
            <div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                {t("edit_resale_listing", "Edit Resale Listing")}
              </h1>
              <p className="text-slate-400 text-sm font-medium mt-0.5">
                {t(
                  "update_resale_subtitle",
                  "Update your resale listing information instantly"
                )}
              </p>
            </div>
          </div>

          <Link
            to="/buyer/resale"
            className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition cursor-pointer"
          >
            <ChevronLeft size={16} /> {t("back", "Back")}
          </Link>
        </div>

        {/* Form Container */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl p-6 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.015)] border border-slate-100/80 space-y-6"
        >
          {/* Quantity Input */}
          <div>
            <label className="block text-xs uppercase tracking-wider font-bold text-slate-400 mb-2">
              {t("quantity_to_sell", "Quantity To Sell")}
            </label>
            <input
              type="number"
              min="1"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              className="w-full border border-slate-200/70 rounded-2xl px-4 py-3.5 outline-none transition duration-150 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
              placeholder={t("enter_stock_quantity", "Enter stock quantity")}
              required
            />
          </div>

          {/* Price Input */}
          <div>
            <label className="block text-xs uppercase tracking-wider font-bold text-slate-400 mb-2">
              {t("price_per_unit_lbl", "Price Per Unit (₹)")}
            </label>
            <input
              type="number"
              min="1"
              name="price_per_unit"
              value={formData.price_per_unit}
              onChange={handleChange}
              className="w-full border border-slate-200/70 rounded-2xl px-4 py-3.5 outline-none transition duration-150 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
              placeholder={t("enter_price_per_unit", "Enter price per unit")}
              required
            />
          </div>

          {/* Description Input */}
          <div>
            <label className="block text-xs uppercase tracking-wider font-bold text-slate-400 mb-2">
              {t("description_notes", "Description / Notes")}
            </label>
            <textarea
              rows="5"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full border border-slate-200/70 rounded-2xl px-4 py-3.5 outline-none transition duration-150 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50 resize-none"
              placeholder={t(
                "write_short_description",
                "Write short product descriptions..."
              )}
            />
          </div>

          {/* Status Select dropdown */}
          <div>
            <label className="block text-xs uppercase tracking-wider font-bold text-slate-400 mb-2">
              {t("listing_status", "Listing Status")}
            </label>
            <div className="relative">
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full bg-white border border-slate-200/70 rounded-2xl px-4 py-3.5 outline-none transition duration-150 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50 appearance-none cursor-pointer text-slate-800 font-medium"
              >
                <option value="Available">{t("available", "Available")}</option>
                <option value="Sold">{t("sold", "Sold")}</option>
                <option value="Inactive">{t("inactive", "Inactive")}</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                <svg
                  className="fill-current h-4 w-4"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Dynamic Action Buttons */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
            <Link
              to="/buyer/resale"
              className="flex items-center justify-center bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold py-3.5 rounded-2xl transition text-sm cursor-pointer"
            >
              {t("cancel", "Cancel")}
            </Link>

            <button
              type="submit"
              disabled={saving}
              className="flex items-center justify-center bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300 text-white font-black py-3.5 rounded-2xl transition text-sm shadow-[0_10px_25px_-5px_rgba(16,185,129,0.2)] active:scale-[0.99] cursor-pointer"
            >
              {saving
                ? t("updating", "Updating...")
                : t("update_listing", "Update Listing")}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default BuyerResaleEdit;