import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next"; 
import FarmerSidebar from "@/components/farmer/FarmerSidebar";
import { getFarmerProducts, deleteProduct } from "@/services/productService";
import { Leaf, Menu, Edit, Trash2 } from "lucide-react";

const MyProducts = () => {
  const { t } = useTranslation(); 

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await getFarmerProducts();
      setProducts(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(t("my_products.alerts.delete_confirm"));
    if (!confirmDelete) return;

    try {
      await deleteProduct(id);
      setProducts(products.filter((product) => product.id !== id));
    } catch (error) {
      alert(t("my_products.alerts.delete_failed"));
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
                {t("my_products.title")}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5 font-medium">
                {t("my_products.subtitle")}
              </p>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="py-20 text-center text-sm font-medium text-slate-500">
            {t("my_products.loading")}
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-10 text-center text-sm font-medium text-slate-400">
            {t("my_products.no_products")}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden flex flex-col"
              >
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 sm:h-52 object-cover"
                  />
                  {product.organic && (
                    <span className="absolute top-3 left-3 bg-emerald-500 text-white text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-xs">
                      <Leaf size={11} className="fill-white" /> {t("my_products.organic_badge")}
                    </span>
                  )}
                </div>

                <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between">
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight line-clamp-1">
                      {product.name}
                    </h2>
                    <div className="mt-1.5 space-y-0.5 text-xs sm:text-sm font-medium text-slate-500">
                      <p className="text-emerald-600 font-bold text-sm sm:text-base">
                        ₹{product.price}
                      </p>
                      <p>
                        {t("my_products.stock_label")}: {product.stock}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-50 flex items-center gap-2">
                    <Link
                      to={`/farmer/edit-product/${product.id}`}
                      className="flex-1"
                    >
                      <button className="w-full cursor-pointer bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-xl text-xs sm:text-sm font-bold transition flex items-center justify-center gap-1.5 shadow-2xs">
                        <Edit size={14} /> {t("my_products.buttons.edit")}
                      </button>
                    </Link>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="cursor-pointer bg-rose-500 hover:bg-rose-600 text-white px-3 py-2 rounded-xl text-xs sm:text-sm font-bold transition flex items-center justify-center gap-1.5 shadow-2xs"
                    >
                      <Trash2 size={14} /> {t("my_products.buttons.delete")}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyProducts;