import { useState } from "react";
import { useTranslation } from "react-i18next"; 
import FarmerSidebar from "@/components/farmer/FarmerSidebar";
import { addProduct } from "@/services/productService";
import { Upload, Leaf, Tag, Layers, Landmark, Info, Menu } from "lucide-react";

const AddProduct = () => {
  const { t } = useTranslation(); 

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

  const [imageFile, setImageFile] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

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
      const data = new FormData();

      data.append("name", formData.name);
      data.append("description", formData.description);
      data.append("category_id", formData.category_id);
      data.append("quantity", formData.quantity);
      data.append("unit", formData.unit);
      data.append("price", formData.price);
      data.append("stock", formData.stock);
      data.append("organic", formData.organic);
      data.append("location", formData.location);

      if (imageFile) {
        data.append("image", imageFile);
      }

      await addProduct(data);

      alert(t("add_product.alerts.success"));

      setFormData({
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

      setImageFile(null);
    } catch (error) {
      console.error(error);
      alert(error?.response?.data?.message || t("add_product.alerts.failed"));
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50/60 w-full relative">
      {/* Sidebar Responsive Handling */}
      <div
        className={`fixed inset-y-0 left-0 z-50 transform ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:relative md:translate-x-0 transition-transform duration-300 bg-white`}
      >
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
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-2 text-slate-600 hover:bg-slate-100 rounded-xl md:hidden border border-slate-200"
              >
                <Menu size={20} />
              </button>
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-950 tracking-tight">
                  {t("add_product.title")}
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5 font-medium">
                  {t("add_product.subtitle")}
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
                <Tag size={13} className="text-slate-400" /> {t("add_product.fields.name")}
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={t("add_product.placeholders.name")}
                className="w-full bg-slate-50/50 border border-slate-200 p-3 rounded-xl text-sm font-medium focus:outline-hidden focus:border-emerald-500 focus:bg-white transition"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Info size={13} className="text-slate-400" /> {t("add_product.fields.description")}
              </label>
              <textarea
                name="description"
                rows="4"
                value={formData.description}
                onChange={handleChange}
                placeholder={t("add_product.placeholders.description")}
                className="w-full bg-slate-50/50 border border-slate-200 p-3 rounded-xl text-sm font-medium focus:outline-hidden focus:border-emerald-500 focus:bg-white transition resize-none"
                required
              />
            </div>

            {/* Product Image Upload Section */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Upload size={13} className="text-slate-400" /> {t("add_product.fields.image")}
              </label>

              <div className="relative border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/40 p-4 sm:p-6 text-center hover:bg-slate-50 transition-colors group">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files[0])}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  required={!imageFile}
                />
                <div className="flex flex-col items-center justify-center">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 bg-white border border-slate-100 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-emerald-500 shadow-2xs mb-2.5 transition-colors">
                    <Upload size={18} />
                  </div>
                  <p className="text-xs font-bold text-slate-700">
                    {imageFile
                      ? t("add_product.image_upload.change")
                      : t("add_product.image_upload.click")}
                  </p>
                  <p className="text-[10px] sm:text-[11px] text-slate-400 font-medium mt-1">
                    {t("add_product.image_upload.hint")}
                  </p>
                </div>
              </div>

              {imageFile && (
                <div className="mt-4 flex justify-center sm:justify-start">
                  <img
                    src={URL.createObjectURL(imageFile)}
                    alt="Preview"
                    className="w-32 h-32 sm:w-40 sm:h-40 object-cover rounded-xl border border-slate-100 shadow-xs"
                  />
                </div>
              )}
            </div>

            {/* Category & Quantity Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Layers size={13} className="text-slate-400" /> {t("add_product.fields.category_id")}
                </label>
                <input
                  type="number"
                  name="category_id"
                  value={formData.category_id}
                  onChange={handleChange}
                  placeholder={t("add_product.placeholders.category_id")}
                  className="w-full bg-slate-50/50 border border-slate-200 p-3 rounded-xl text-sm font-medium focus:outline-hidden focus:border-emerald-500 focus:bg-white transition"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  {t("add_product.fields.quantity")}
                </label>
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder={t("add_product.placeholders.quantity")}
                  className="w-full bg-slate-50/50 border border-slate-200 p-3 rounded-xl text-sm font-medium focus:outline-hidden focus:border-emerald-500 focus:bg-white transition"
                  required
                />
              </div>
            </div>

            {/* Unit & Price Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  {t("add_product.fields.unit")}
                </label>
                <input
                  type="text"
                  name="unit"
                  value={formData.unit}
                  onChange={handleChange}
                  className="w-full bg-slate-50/50 border border-slate-200 p-3 rounded-xl text-sm font-medium focus:outline-hidden focus:border-emerald-500 focus:bg-white transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  {t("add_product.fields.price")}
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder={t("add_product.placeholders.price")}
                  className="w-full bg-slate-50/50 border border-slate-200 p-3 rounded-xl text-sm font-medium focus:outline-hidden focus:border-emerald-500 focus:bg-white transition"
                  required
                />
              </div>
            </div>

            {/* Stock & Location Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  {t("add_product.fields.stock")}
                </label>
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  placeholder={t("add_product.placeholders.stock")}
                  className="w-full bg-slate-50/50 border border-slate-200 p-3 rounded-xl text-sm font-medium focus:outline-hidden focus:border-emerald-500 focus:bg-white transition"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Landmark size={13} className="text-slate-400" /> {t("add_product.fields.location")}
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder={t("add_product.placeholders.location")}
                  className="w-full bg-slate-50/50 border border-slate-200 p-3 rounded-xl text-sm font-medium focus:outline-hidden focus:border-emerald-500 focus:bg-white transition"
                  required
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
                  <Leaf
                    size={15}
                    className={
                      formData.organic
                        ? "text-emerald-500 fill-emerald-500"
                        : "text-slate-400 group-hover:text-emerald-500"
                    }
                  />
                  {t("add_product.fields.organic")}
                </span>
              </label>
            </div>

            {/* Form Submit CTA Action */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 px-4 rounded-xl text-sm font-bold tracking-wide shadow-xs transition-colors cursor-pointer"
              >
                {t("add_product.submit_btn")}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;