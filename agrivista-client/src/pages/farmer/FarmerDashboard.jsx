import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import axios from "axios";
import FarmerSidebar from "@/components/farmer/FarmerSidebar";
import { getFarmerContracts } from "@/services/contractService";
import { getFarmerProducts } from "@/services/productService";

import {
  CloudSun,
  Send,
  Bot,
  Spade,
  Thermometer,
  Droplets,
  Menu,
  Sparkles,
  ShoppingBag,
  FileText,
  Sprout,
  ArrowRight,
  Clock,
  CheckCircle2,
  ImagePlus,
  X,
  Globe,
  ChevronDown,
} from "lucide-react";

// ✅ Dynamic API Base URL Setup
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const FarmerDashboard = () => {
  const { t, i18n } = useTranslation();

  const [contracts, setContracts] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [question, setQuestion] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [aiAnswer, setAiAnswer] = useState("");
  const [weatherAdvice, setWeatherAdvice] = useState("");
  const [loadingAnswer, setLoadingAnswer] = useState(false);
  const [loadingWeather, setLoadingWeather] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);

  const languages = [
    { code: "en", name: "English" },
    { code: "bn", name: "বাংলা" },
    { code: "hi", name: "हिन्दी" },
  ];

  const handleLanguageChange = (langCode) => {
    i18n.changeLanguage(langCode);
    setIsLangDropdownOpen(false);
  };

  const [weatherData, setWeatherData] = useState({
    temp: "--°C",
    humidity: "--%",
    location: "Kolkata, West Bengal",
  });

  useEffect(() => {
    loadData();
    fetchWeatherAdvice();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [contractData, productData] = await Promise.all([
        getFarmerContracts(),
        getFarmerProducts(),
      ]);
      setContracts(contractData || []);
      setProducts(productData || []);
    } catch (error) {
      console.error("Failed to load dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherAdvice = async () => {
    setLoadingWeather(true);
    try {
      // ✅ Updated API Endpoint
      const res = await axios.post(`${API_BASE_URL}/ai/weather-advice`, {
        location: "Kolkata, West Bengal",
      });

      if (res.data.success) {
        setWeatherAdvice(res.data.advice);
        if (res.data.liveData) {
          setWeatherData({
            temp: res.data.liveData.temp,
            humidity: res.data.liveData.humidity,
            location: res.data.liveData.location,
          });
        }
      }
    } catch (err) {
      setWeatherAdvice(t("weather.failed_advice"));
    } finally {
      setLoadingWeather(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (imagePreview) URL.revokeObjectURL(imagePreview);
      setSelectedImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const removeImage = () => {
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setSelectedImage(null);
    setImagePreview(null);
  };

  const handleAiQuerySubmit = async (e) => {
    e.preventDefault();
    if (!question.trim() && !selectedImage) return;

    setLoadingAnswer(true);
    setAiAnswer("");

    try {
      const formData = new FormData();
      formData.append("question", question);
      if (selectedImage) {
        formData.append("image", selectedImage);
      }

      // ✅ Updated API Endpoint
      const res = await axios.post(`${API_BASE_URL}/ai/ask-expert`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.success) {
        setAiAnswer(res.data.answer);
        setQuestion("");
        removeImage();
      }
    } catch (err) {
      setAiAnswer(t("ai_chat.error_msg"));
    } finally {
      setLoadingAnswer(false);
    }
  };

  const summary = useMemo(() => {
    const getCountByStatus = (status) =>
      contracts.filter(
        (contract) => String(contract.status).toLowerCase() === status
      ).length;

    return {
      productCount: products.length,
      pending: getCountByStatus("pending"),
      accepted: getCountByStatus("accepted"),
      tokenPaid: getCountByStatus("token_paid"),
      harvestReady: getCountByStatus("harvest_ready"),
    };
  }, [contracts, products]);

  return (
    <div className="flex min-h-screen bg-slate-50/80 w-full relative antialiased font-sans">
      <div
        className={`fixed inset-y-0 left-0 z-50 transform ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:relative md:translate-x-0 transition-transform duration-300 bg-white border-r border-slate-200/80`}
      >
        <FarmerSidebar />
      </div>

      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-40 md:hidden transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <main className="flex-1 p-4 sm:p-6 md:p-8 lg:p-10 w-full overflow-x-hidden">
        {/* Header (With Styled Language Selector Dropdown) */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/70 shadow-xs">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 rounded-2xl md:hidden border border-slate-200 transition-colors"
            >
              <Menu size={20} />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  {t("farmer_dashboard_title", "Farmer Dashboard")}
                </h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                  <Sparkles size={12} /> {t("farmer_live", "Live")}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">
                {t(
                  "farmer_dashboard_subtitle",
                  "Quick overview and access to your products, contracts, and AI advisory system."
                )}
              </p>
            </div>
          </div>

          {/* 🌐 Custom Language Switcher Dropdown */}
          <div className="relative self-end sm:self-auto">
            <button
              onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
              className="flex items-center gap-2 px-4 py-2 bg-slate-100/80 hover:bg-slate-200/70 text-slate-700 rounded-2xl border border-slate-200 transition-all font-medium text-sm cursor-pointer"
            >
              <Globe size={18} className="text-emerald-600" />
              <span>
                {languages.find((lang) => lang.code === i18n.language)?.name ||
                  "English"}
              </span>
              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${
                  isLangDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown Menu */}
            {isLangDropdownOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setIsLangDropdownOpen(false)}
                />

                <div className="absolute right-0 mt-2 w-40 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-20 transition-all">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => handleLanguageChange(lang.code)}
                      className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center justify-between cursor-pointer ${
                        i18n.language === lang.code
                          ? "bg-emerald-50 text-emerald-700 font-bold"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      }`}
                    >
                      {lang.name}
                      {i18n.language === lang.code && (
                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                      )}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {loading ? (
          <div className="py-32 text-center flex flex-col items-center justify-center gap-3">
            <div className="w-8 h-8 border-3 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm font-semibold text-slate-500">{t("common.loading")}</p>
          </div>
        ) : (
          <section className="space-y-8 max-w-7xl">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all group">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">{t("stats.total_products")}</span>
                  <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-600 group-hover:scale-110 transition-transform">
                    <ShoppingBag size={22} />
                  </div>
                </div>
                <p className="text-3xl font-black text-slate-900 tracking-tight">{summary.productCount}</p>
                <p className="text-xs text-slate-500 font-medium mt-2">{t("stats.total_products_desc")}</p>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all group">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">{t("stats.pending_requests")}</span>
                  <div className="p-3 rounded-2xl bg-amber-50 text-amber-600 group-hover:scale-110 transition-transform">
                    <Clock size={22} />
                  </div>
                </div>
                <p className="text-3xl font-black text-amber-500 tracking-tight">{summary.pending}</p>
                <p className="text-xs text-slate-500 font-medium mt-2">{t("stats.pending_requests_desc")}</p>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all group">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">{t("stats.active_contracts")}</span>
                  <div className="p-3 rounded-2xl bg-sky-50 text-sky-600 group-hover:scale-110 transition-transform">
                    <FileText size={22} />
                  </div>
                </div>
                <p className="text-3xl font-black text-sky-600 tracking-tight">{summary.accepted}</p>
                <p className="text-xs text-slate-500 font-medium mt-2">{t("stats.active_contracts_desc")}</p>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all group">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">{t("stats.harvest_ready")}</span>
                  <div className="p-3 rounded-2xl bg-indigo-50 text-indigo-600 group-hover:scale-110 transition-transform">
                    <Sprout size={22} />
                  </div>
                </div>
                <p className="text-3xl font-black text-emerald-600 tracking-tight">{summary.harvestReady}</p>
                <p className="text-xs text-slate-500 font-medium mt-2">{t("stats.harvest_ready_desc")}</p>
              </div>
            </div>

            {/* Quick Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              <Link
                to="/farmer/products"
                className="group relative rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3.5 rounded-2xl bg-emerald-500/10 text-emerald-600">
                    <ShoppingBag size={24} />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <ArrowRight size={16} />
                  </div>
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">{t("quick_links.my_product")}</p>
                  <p className="mt-1 text-xl font-bold text-slate-900 tracking-tight">{t("quick_links.manage_products")}</p>
                </div>
              </Link>

              <Link
                to="/farmer/incoming-contracts"
                className="group relative rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3.5 rounded-2xl bg-amber-500/10 text-amber-600">
                    <Clock size={24} />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                    <ArrowRight size={16} />
                  </div>
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">{t("quick_links.buyer_requests")}</p>
                  <p className="mt-1 text-xl font-bold text-slate-900 tracking-tight">{t("quick_links.incoming_contracts")}</p>
                </div>
              </Link>

              <Link
                to="/farmer/status-guide"
                className="group relative rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden sm:col-span-2 md:col-span-1"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3.5 rounded-2xl bg-sky-500/10 text-sky-600">
                    <CheckCircle2 size={24} />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                    <ArrowRight size={16} />
                  </div>
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">{t("quick_links.lifecycle_guide")}</p>
                  <p className="mt-1 text-xl font-bold text-slate-900 tracking-tight">{t("quick_links.contract_status")}</p>
                </div>
              </Link>
            </div>

            {/* Weather & AI Chat */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
              <div className="lg:col-span-1 rounded-3xl bg-white p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-amber-50 p-3 text-amber-600 border border-amber-100 shrink-0">
                      <CloudSun size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-base">{t("weather.smart_weather")}</h3>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{weatherData.location}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-slate-50/80 p-3.5 flex items-center gap-2.5 border border-slate-100">
                      <Thermometer className="h-5 w-5 text-rose-500 shrink-0" />
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold block uppercase">{t("weather.temp")}</span>
                        <span className="text-sm font-black text-slate-800">{weatherData.temp}</span>
                      </div>
                    </div>
                    <div className="rounded-2xl bg-slate-50/80 p-3.5 flex items-center gap-2.5 border border-slate-100">
                      <Droplets className="h-5 w-5 text-sky-500 shrink-0" />
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold block uppercase">{t("weather.humidity")}</span>
                        <span className="text-sm font-black text-slate-800 truncate">{weatherData.humidity}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <label className="text-xs font-extrabold text-emerald-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Sparkles size={14} /> {t("weather.ai_advisory")}
                  </label>
                  {loadingWeather ? (
                    <div className="h-20 w-full bg-slate-100/70 animate-pulse rounded-2xl" />
                  ) : (
                    <p className="text-xs font-medium text-slate-600 whitespace-pre-line leading-relaxed bg-emerald-50/40 p-3.5 rounded-2xl border border-emerald-100/60">
                      {weatherAdvice}
                    </p>
                  )}
                </div>
              </div>

              <div className="lg:col-span-2 rounded-3xl bg-white p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-600 border border-emerald-100 shrink-0">
                      <Bot size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-base">{t("ai_chat.title")}</h3>
                      <p className="text-xs text-slate-500 font-medium">{t("ai_chat.subtitle")}</p>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-slate-50/80 p-4 min-h-[150px] max-h-[220px] overflow-y-auto border border-slate-100">
                    {loadingAnswer && (
                      <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 animate-pulse py-12 justify-center">
                        <Spade className="h-4 w-4 animate-spin" /> {t("ai_chat.analyzing")}
                      </div>
                    )}
                    {!aiAnswer && !loadingAnswer && (
                      <p className="text-xs font-medium text-slate-400 italic text-center py-12">
                        {t("ai_chat.placeholder_hint")}
                      </p>
                    )}
                    {aiAnswer && (
                      <div className="text-xs font-medium text-slate-700 whitespace-pre-line leading-relaxed">
                        {aiAnswer}
                      </div>
                    )}
                  </div>
                </div>

                <form onSubmit={handleAiQuerySubmit} className="relative pt-2 space-y-2">
                  {imagePreview && (
                    <div className="relative inline-block">
                      <img
                        src={imagePreview}
                        alt="Crop Disease Preview"
                        className="w-16 h-16 object-cover rounded-xl border border-slate-200"
                      />
                      <button
                        type="button"
                        onClick={removeImage}
                        className="absolute -top-2 -right-2 bg-rose-500 text-white rounded-full p-0.5 shadow-md hover:bg-rose-600 transition cursor-pointer"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  )}

                  <div className="relative flex items-center">
                    <input
                      type="file"
                      id="crop-image-input"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />

                    <label
                      htmlFor="crop-image-input"
                      className="absolute left-2.5 p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl cursor-pointer transition"
                      title={t("ai_chat.upload_tooltip")}
                    >
                      <ImagePlus size={18} />
                    </label>

                    <input
                      type="text"
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      placeholder={t("ai_chat.input_placeholder")}
                      className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-12 text-xs font-medium text-slate-800 shadow-2xs focus:border-emerald-500 focus:outline-none transition"
                      disabled={loadingAnswer}
                    />

                    <button
                      type="submit"
                      className="absolute right-2.5 p-1.5 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 disabled:bg-slate-200 disabled:text-slate-400 transition cursor-pointer"
                      disabled={loadingAnswer || (!question.trim() && !selectedImage)}
                    >
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default FarmerDashboard;