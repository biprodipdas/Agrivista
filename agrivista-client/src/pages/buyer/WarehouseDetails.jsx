import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next"; // 🌐 Translation Hook

import BuyerSidebar from "@/components/buyer/BuyerSidebar";
import { createResaleListing } from "@/services/resaleService";
import { Menu } from "lucide-react";

import { getWarehouseById } from "@/services/warehouseService";

const WarehouseDetails = () => {
  const { t } = useTranslation(); // 🌐 translation function
  const { id } = useParams();

  const [warehouse, setWarehouse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    quantity: "",
    price_per_unit: "",
    description: "",
  });

  useEffect(() => {
    loadWarehouse();
  }, []);

  const loadWarehouse = async () => {
    try {
      const data = await getWarehouseById(id);
      setWarehouse(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateListing = async () => {
    try {
      if (!form.quantity || !form.price_per_unit) {
        alert(t("fill_required_fields", "Please fill all required fields"));
        return;
      }

      if (Number(form.quantity) > warehouse.available_quantity) {
        alert(
          t(
            "quantity_exceeds_stock",
            "Quantity exceeds available stock"
          )
        );
        return;
      }

      await createResaleListing({
        warehouse_id: warehouse.id,
        quantity: Number(form.quantity),
        price_per_unit: Number(form.price_per_unit),
        description: form.description,
      });

      alert(
        t(
          "listing_created_success",
          "Listing Created Successfully"
        )
      );

      setShowModal(false);

      setForm({
        quantity: "",
        price_per_unit: "",
        description: "",
      });
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          t("failed_create_listing", "Failed to create listing")
      );
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen bg-slate-50/60 w-full relative">
        <div
          className={`fixed inset-y-0 left-0 z-50 transform ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          } md:relative md:translate-x-0 transition-transform duration-300 bg-white`}
        >
          <BuyerSidebar />
        </div>
        <main className="flex-1 flex justify-center items-center py-25 text-sm font-medium text-slate-500">
          {t("loading", "Loading...")}
        </main>
      </div>
    );
  }

  if (!warehouse) {
    return (
      <div className="flex min-h-screen bg-slate-50/60 w-full relative">
        <div
          className={`fixed inset-y-0 left-0 z-50 transform ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          } md:relative md:translate-x-0 transition-transform duration-300 bg-white`}
        >
          <BuyerSidebar />
        </div>
        <main className="flex-1 flex justify-center items-center py-25 text-sm font-medium text-slate-500">
          {t("warehouse_item_not_found", "Warehouse Item Not Found")}
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-50/60 w-full relative">
      {/* Sidebar Responsive Handling */}
      <div
        className={`fixed inset-y-0 left-0 z-50 transform ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:relative md:translate-x-0 transition-transform duration-300 bg-white`}
      >
        <BuyerSidebar />
      </div>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-6 md:p-8 lg:p-10 w-full overflow-x-hidden">
        {/* Header Section with Mobile Menu Toggle */}
        <div className="mb-6 md:mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 text-slate-600 hover:bg-slate-100 rounded-xl md:hidden border border-slate-200 shrink-0"
            >
              <Menu size={20} />
            </button>
            <div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-950 tracking-tight">
                {t("warehouse_details_title", "Warehouse Details")}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5 font-medium">
                {t(
                  "warehouse_details_subtitle",
                  "Complete warehouse information"
                )}
              </p>
            </div>
          </div>
          <Link
            to="/buyer/warehouse"
            className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-semibold text-xs sm:text-sm shadow-xs transition text-center sm:w-auto w-full self-start"
          >
            {t("back", "Back")}
          </Link>
        </div>

        {/* Details Grid layout */}
        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 items-start">
          {/* Warehouse Image */}
          <div className="w-full">
            <img
              src={warehouse.image}
              alt={warehouse.name}
              className="w-full rounded-2xl shadow-xs border border-slate-100 object-cover aspect-[4/3] lg:aspect-auto"
            />
          </div>

          {/* Details Card */}
          <div className="bg-white rounded-2xl border border-slate-100 p-5 sm:p-8 shadow-xs w-full">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-950 tracking-tight">
              {warehouse.name}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 font-semibold tracking-wide uppercase">
              {warehouse.category_name}
            </p>

            {/* Info Rows */}
            <div className="mt-6 md:mt-8 space-y-3.5 border-t border-slate-100 pt-4 text-xs sm:text-sm">
              <div className="flex justify-between items-center py-0.5">
                <span className="text-slate-500 font-medium">
                  {t("purchase_price", "Purchase Price")}
                </span>
                <b className="text-slate-900 font-bold">
                  ₹{warehouse.purchase_price}
                </b>
              </div>

              <div className="flex justify-between items-center py-0.5">
                <span className="text-slate-500 font-medium">
                  {t("available_stock", "Available Stock")}
                </span>
                <b className="text-slate-900 font-bold">
                  {warehouse.available_quantity}
                </b>
              </div>

              <div className="flex justify-between items-center py-0.5">
                <span className="text-slate-500 font-medium">
                  {t("reserved_stock", "Reserved Stock")}
                </span>
                <b className="text-slate-900 font-bold">
                  {warehouse.reserved_quantity}
                </b>
              </div>

              <div className="flex justify-between items-center py-0.5">
                <span className="text-slate-500 font-medium">
                  {t("damaged_stock", "Damaged Stock")}
                </span>
                <b className="text-slate-900 font-bold">
                  {warehouse.damaged_quantity}
                </b>
              </div>

              <div className="flex justify-between items-center py-0.5">
                <span className="text-slate-500 font-medium">
                  {t("batch_number", "Batch Number")}
                </span>
                <b className="text-slate-900 font-bold">
                  {warehouse.batch_number || t("not_available", "N/A")}
                </b>
              </div>

              <div className="flex justify-between items-center py-0.5">
                <span className="text-slate-500 font-medium">
                  {t("expiry_date", "Expiry Date")}
                </span>
                <b className="text-slate-900 font-bold">
                  {warehouse.expiry_date || t("not_available", "N/A")}
                </b>
              </div>

              <div className="flex justify-between items-center py-0.5">
                <span className="text-slate-500 font-medium">
                  {t("storage_location", "Storage Location")}
                </span>
                <b className="text-slate-900 font-bold">
                  {warehouse.storage_location || t("not_available", "N/A")}
                </b>
              </div>

              <div className="flex justify-between items-center py-0.5">
                <span className="text-slate-500 font-medium">
                  {t("unit", "Unit")}
                </span>
                <b className="text-slate-900 font-bold">{warehouse.unit}</b>
              </div>

              <div className="flex justify-between items-center py-0.5">
                <span className="text-slate-500 font-medium">
                  {t("location", "Location")}
                </span>
                <b className="text-slate-900 font-bold">
                  {warehouse.location}
                </b>
              </div>
            </div>

            {/* Action Buttons CTAs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8 md:mt-10">
              <Link
                to={`/buyer/warehouse/edit/${warehouse.id}`}
                className="bg-amber-500 hover:bg-amber-600 text-white text-center font-bold text-xs sm:text-sm rounded-xl py-3 shadow-xs transition"
              >
                {t("edit_warehouse", "Edit Warehouse")}
              </Link>
              <button
                type="button"
                onClick={() => setShowModal(true)}
                className="bg-green-600 hover:bg-green-700 text-white font-bold text-xs sm:text-sm rounded-xl py-3 shadow-xs transition cursor-pointer"
              >
                {t("list_for_resale", "List For Resale")}
              </button>
            </div>
          </div>
        </div>

        {/* =========================================
            Resale Listing Modal
        ========================================= */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 transition-all duration-300">
            <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl flex flex-col max-h-[90vh] overflow-hidden border border-slate-100">
              {/* Header */}
              <div className="px-6 py-5 border-b border-slate-100 flex-shrink-0">
                <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  {t("list_product_resale_modal_title", "List Product For Resale")}
                </h2>
                <p className="text-xs md:text-sm text-slate-500 mt-1">
                  {t(
                    "list_product_resale_modal_subtitle",
                    "Create a resale listing from your warehouse stock."
                  )}
                </p>
              </div>

              <div className="p-6 space-y-5 overflow-y-auto flex-grow scrollbar-thin scrollbar-thumb-slate-200">
                {/* Product Field */}
                <div>
                  <label className="block text-xs uppercase tracking-wider font-bold text-slate-500 mb-2">
                    {t("product_name", "Product Name")}
                  </label>
                  <input
                    disabled
                    value={warehouse.name}
                    className="w-full border border-slate-200 rounded-2xl px-4 py-3 bg-slate-50 text-slate-600 font-medium cursor-not-allowed"
                  />
                </div>

                {/* Available Stock Field */}
                <div>
                  <label className="block text-xs uppercase tracking-wider font-bold text-slate-500 mb-2">
                    {t("available_stock", "Available Stock")}
                  </label>
                  <input
                    disabled
                    value={warehouse.available_quantity}
                    className="w-full border border-slate-200 rounded-2xl px-4 py-3 bg-slate-50 text-slate-600 font-semibold cursor-not-allowed"
                  />
                </div>

                {/* Quantity to Sell Field */}
                <div>
                  <label className="block text-xs uppercase tracking-wider font-bold text-slate-700 mb-2">
                    {t("quantity_to_sell", "Quantity To Sell")} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    value={form.quantity}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        quantity: e.target.value,
                      })
                    }
                    className="w-full border border-slate-200 rounded-2xl px-4 py-3 outline-none transition duration-150 focus:border-green-500 focus:ring-4 focus:ring-green-100"
                    placeholder={t("placeholder_enter_quantity", "Enter quantity")}
                  />
                </div>

                {/* Price Field */}
                <div>
                  <label className="block text-xs uppercase tracking-wider font-bold text-slate-700 mb-2">
                    {t("price_per_unit", "Price Per Unit (₹)")} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    value={form.price_per_unit}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        price_per_unit: e.target.value,
                      })
                    }
                    className="w-full border border-slate-200 rounded-2xl px-4 py-3 outline-none transition duration-150 focus:border-green-500 focus:ring-4 focus:ring-green-100"
                    placeholder={t("placeholder_enter_price", "Enter price")}
                  />
                </div>

                {/* Description Field */}
                <div>
                  <label className="block text-xs uppercase tracking-wider font-bold text-slate-700 mb-2">
                    {t("description", "Description")}
                  </label>
                  <textarea
                    rows={4}
                    value={form.description}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        description: e.target.value,
                      })
                    }
                    className="w-full border border-slate-200 rounded-2xl px-4 py-3 outline-none transition duration-150 focus:border-green-500 focus:ring-4 focus:ring-green-100 resize-none"
                    placeholder={t(
                      "placeholder_resale_description",
                      "Write product condition, quality or other description..."
                    )}
                  />
                </div>
              </div>

              {/* Footer */}
              <div className="border-t border-slate-100 px-6 py-5 flex gap-3 flex-shrink-0 bg-slate-50/50">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3.5 rounded-2xl border border-slate-300 text-slate-700 font-semibold hover:bg-slate-100 transition duration-150"
                >
                  {t("cancel", "Cancel")}
                </button>

                <button
                  onClick={handleCreateListing}
                  className="flex-1 py-3.5 rounded-2xl bg-green-600 hover:bg-green-700 text-white font-bold shadow-md shadow-green-100 transition duration-150 active:scale-[0.98]"
                >
                  {t("create_listing", "Create Listing")}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default WarehouseDetails;