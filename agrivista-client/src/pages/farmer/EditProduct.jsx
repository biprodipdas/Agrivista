import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import FarmerSidebar from "@/components/farmer/FarmerSidebar";
import { updateProduct, getProductById } from "@/services/productService";
import { Leaf, Tag, Layers, Landmark, Info, Menu } from "lucide-react";

const EditProduct = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category_id: "",
    quantity: "",
    unit: "kg",
    price: "",
    stock: "",
    organic: false,
    location: "",
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    loadProduct();
  }, []);

  const loadProduct = async () => {
    try {
      const product = await getProductById(id);

      setFormData({
        name: product.name || "",
        description: product.description || "",
        category_id: product.category_id || "",
        quantity: product.quantity || "",
        unit: product.unit || "kg",
        price: product.price || "",
        stock: product.stock || "",
        organic: product.organic || false,
        location: product.location || "",
      });
    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateProduct(id, formData);
      alert(t("Product Updated Successfully"));
      navigate("/farmer/products");
    } catch (error) {
      alert(error?.response?.data?.message || t("Update Failed"));
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50/60 w-full relative">
      {/* Sidebar Responsive Handling */}
      <div className={`fixed inset-y-0 left-0 z-50 transform ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} md:relative md:translate-x-0 transition-transform duration-300 bg-white`}>
        <FarmerSidebar />
      </div>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <div className="flex-1 p-4 sm:p-6 md:p-8 lg:p-10 w-full overflow-x-hidden">
        <div className="max-w-3xl mx-auto">
          
          {/* Header Section with Mobile Menu Toggle */}
          <div className="mb-6 md:mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <button 
                type="button"
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-2 text-slate-600 hover:bg-slate-100 rounded-xl md:hidden border border-slate-200"
              >
                <Menu size={20} />
              </button>
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-950 tracking-tight">
                  {t("Edit Product")}
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5 font-medium">
                  {t("Modify your harvest details, update pricing, or adjust available stock.")}
                </p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl border border-slate-100 shadow-2xs p-4 sm:p-6 md:p-8 space-y-5 md:space-y-6"
          >
            {/* Product Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Tag size={13} className="text-slate-400" /> {t("Product Name")}
              </label>
              <input
                type="text"
                name="name"
                placeholder={t("Product Name")}
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-slate-50/50 border border-slate-200 p-3 rounded-xl text-sm font-medium focus:outline-hidden focus:border-emerald-500 focus:bg-white transition"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Info size={13} className="text-slate-400" /> {t("Description")}
              </label>
              <textarea
                name="description"
                placeholder={t("Description")}
                rows="4"
                value={formData.description}
                onChange={handleChange}
                className="w-full bg-slate-50/50 border border-slate-200 p-3 rounded-xl text-sm font-medium focus:outline-hidden focus:border-emerald-500 focus:bg-white transition resize-none"
              />
            </div>

            {/* Category & Quantity Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Layers size={13} className="text-slate-400" /> {t("Category ID")}
                </label>
                <input
                  type="number"
                  name="category_id"
                  placeholder={t("Category ID")}
                  value={formData.category_id}
                  onChange={handleChange}
                  className="w-full bg-slate-50/50 border border-slate-200 p-3 rounded-xl text-sm font-medium focus:outline-hidden focus:border-emerald-500 focus:bg-white transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  {t("Quantity")}
                </label>
                <input
                  type="number"
                  name="quantity"
                  placeholder={t("Quantity")}
                  value={formData.quantity}
                  onChange={handleChange}
                  className="w-full bg-slate-50/50 border border-slate-200 p-3 rounded-xl text-sm font-medium focus:outline-hidden focus:border-emerald-500 focus:bg-white transition"
                />
              </div>
            </div>

            {/* Unit & Price Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  {t("Unit")}
                </label>
                <input
                  type="text"
                  name="unit"
                  placeholder={t("Unit")}
                  value={formData.unit}
                  onChange={handleChange}
                  className="w-full bg-slate-50/50 border border-slate-200 p-3 rounded-xl text-sm font-medium focus:outline-hidden focus:border-emerald-500 focus:bg-white transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  {t("Price (₹)")}
                </label>
                <input
                  type="number"
                  name="price"
                  placeholder={t("Price")}
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full bg-slate-50/50 border border-slate-200 p-3 rounded-xl text-sm font-medium focus:outline-hidden focus:border-emerald-500 focus:bg-white transition"
                />
              </div>
            </div>

            {/* Stock & Location Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  {t("Stock Available")}
                </label>
                <input
                  type="number"
                  name="stock"
                  placeholder={t("Stock")}
                  value={formData.stock}
                  onChange={handleChange}
                  className="w-full bg-slate-50/50 border border-slate-200 p-3 rounded-xl text-sm font-medium focus:outline-hidden focus:border-emerald-500 focus:bg-white transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Landmark size={13} className="text-slate-400" /> {t("Location")}
                </label>
                <input
                  type="text"
                  name="location"
                  placeholder={t("Location")}
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full bg-slate-50/50 border border-slate-200 p-3 rounded-xl text-sm font-medium focus:outline-hidden focus:border-emerald-500 focus:bg-white transition"
                />
              </div>
            </div>

            {/* Organic Premium Checkbox Option */}
            <div className="pt-1">
              <label className="inline-flex items-center gap-3 bg-slate-50 border border-slate-100 p-3.5 rounded-xl cursor-pointer select-none group transition-colors hover:bg-slate-100/70 w-full sm:w-auto">
                <input
                  type="checkbox"
                  name="organic"
                  checked={formData.organic}
                  onChange={handleChange}
                  className="w-4 h-4 text-emerald-600 bg-white border-slate-300 rounded-md focus:ring-emerald-500 accent-emerald-600 shrink-0"
                />
                <span className="text-xs sm:text-sm font-bold text-slate-700 flex items-center gap-1.5">
                  <Leaf size={15} className={formData.organic ? "text-emerald-500 fill-emerald-500" : "text-slate-400 group-hover:text-emerald-500"} /> 
                  {t("This is an Organic Product")}
                </span>
              </label>
            </div>

            {/* Form Submit CTA Action */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 px-4 rounded-xl text-sm font-bold tracking-wide shadow-xs transition-colors cursor-pointer"
              >
                {t("Update Product")}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditProduct;