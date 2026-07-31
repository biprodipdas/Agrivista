import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next"; 

import BuyerSidebar from "@/components/buyer/BuyerSidebar";
import { Menu } from "lucide-react";

import {
  getWarehouseById,
  updateWarehouse,
} from "@/services/warehouseService";

const EditWarehouse = () => {
  const { t } = useTranslation(); 
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [form, setForm] = useState({
    available_quantity: "",
    reserved_quantity: "",
    damaged_quantity: "",
    batch_number: "",
    expiry_date: "",
    storage_location: "",
  });

  useEffect(() => {
    loadWarehouse();
  }, []);

  const loadWarehouse = async () => {
    try {
      const data = await getWarehouseById(id);
      setForm({
        available_quantity: data.available_quantity,
        reserved_quantity: data.reserved_quantity,
        damaged_quantity: data.damaged_quantity,
        batch_number: data.batch_number || "",
        expiry_date: data.expiry_date ? data.expiry_date.substring(0, 10) : "",
        storage_location: data.storage_location || "",
      });
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const changeHandler = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      await updateWarehouse(id, form);
      alert(t("warehouse_updated_success", "Warehouse Updated Successfully"));
      navigate(`/buyer/warehouse/${id}`);
    } catch (error) {
      console.log(error);
      alert(t("update_failed", "Update Failed"));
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
              className="p-2 text-slate-600 hover:bg-slate-100 rounded-xl md:hidden border border-slate-200 shrink-0 cursor-pointer"
            >
              <Menu size={20} />
            </button>
            <div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-950 tracking-tight">
                {t("edit_warehouse_title", "Edit Warehouse")}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5 font-medium">
                {t("edit_warehouse_subtitle", "Update Warehouse Information")}
              </p>
            </div>
          </div>
        </div>

        {/* Form Container */}
        <form
          onSubmit={submitHandler}
          className="bg-white rounded-2xl border border-slate-100 p-5 sm:p-8 shadow-xs max-w-2xl w-full"
        >
          <div className="space-y-4 sm:space-y-5">
            <div>
              <label className="text-xs sm:text-sm font-bold text-slate-700 tracking-wide block">
                {t("available_quantity", "Available Quantity")}
              </label>
              <input
                type="number"
                name="available_quantity"
                value={form.available_quantity}
                onChange={changeHandler}
                className="w-full border border-slate-200 focus:border-green-500 focus:ring-1 focus:ring-green-500/30 rounded-xl p-2.5 sm:p-3 mt-1.5 text-sm outline-hidden transition"
              />
            </div>

            <div>
              <label className="text-xs sm:text-sm font-bold text-slate-700 tracking-wide block">
                {t("reserved_quantity", "Reserved Quantity")}
              </label>
              <input
                type="number"
                name="reserved_quantity"
                value={form.reserved_quantity}
                onChange={changeHandler}
                className="w-full border border-slate-200 focus:border-green-500 focus:ring-1 focus:ring-green-500/30 rounded-xl p-2.5 sm:p-3 mt-1.5 text-sm outline-hidden transition"
              />
            </div>

            <div>
              <label className="text-xs sm:text-sm font-bold text-slate-700 tracking-wide block">
                {t("damaged_quantity", "Damaged Quantity")}
              </label>
              <input
                type="number"
                name="damaged_quantity"
                value={form.damaged_quantity}
                onChange={changeHandler}
                className="w-full border border-slate-200 focus:border-green-500 focus:ring-1 focus:ring-green-500/30 rounded-xl p-2.5 sm:p-3 mt-1.5 text-sm outline-hidden transition"
              />
            </div>

            <div>
              <label className="text-xs sm:text-sm font-bold text-slate-700 tracking-wide block">
                {t("batch_number", "Batch Number")}
              </label>
              <input
                type="text"
                name="batch_number"
                value={form.batch_number}
                onChange={changeHandler}
                className="w-full border border-slate-200 focus:border-green-500 focus:ring-1 focus:ring-green-500/30 rounded-xl p-2.5 sm:p-3 mt-1.5 text-sm outline-hidden transition"
              />
            </div>

            <div>
              <label className="text-xs sm:text-sm font-bold text-slate-700 tracking-wide block">
                {t("expiry_date", "Expiry Date")}
              </label>
              <input
                type="date"
                name="expiry_date"
                value={form.expiry_date}
                onChange={changeHandler}
                className="w-full border border-slate-200 focus:border-green-500 focus:ring-1 focus:ring-green-500/30 rounded-xl p-2.5 sm:p-3 mt-1.5 text-sm outline-hidden transition"
              />
            </div>

            <div>
              <label className="text-xs sm:text-sm font-bold text-slate-700 tracking-wide block">
                {t("storage_location", "Storage Location")}
              </label>
              <input
                type="text"
                name="storage_location"
                value={form.storage_location}
                onChange={changeHandler}
                className="w-full border border-slate-200 focus:border-green-500 focus:ring-1 focus:ring-green-500/30 rounded-xl p-2.5 sm:p-3 mt-1.5 text-sm outline-hidden transition"
              />
            </div>

            {/* Form Actions CTA */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <button
                type="submit"
                className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-xs transition order-1 sm:order-2 cursor-pointer"
              >
                {t("update_warehouse", "Update Warehouse")}
              </button>
              <button
                type="button"
                onClick={() => navigate(`/buyer/warehouse/${id}`)}
                className="w-full sm:w-auto bg-slate-500 hover:bg-slate-600 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl transition order-2 sm:order-1 cursor-pointer"
              >
                {t("cancel", "Cancel")}
              </button>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
};

export default EditWarehouse;