import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import {
  Sprout,
  Users,
  ShieldCheck,
  Target,
  HeartHandshake,
  Award,
  TrendingUp,
  Building2,
  CheckCircle2,
  ArrowRight,
  ShoppingBag,
  Truck,
  Sparkles,
} from "lucide-react";

const AboutPage = () => {
  const { t } = useTranslation();

  const stats = [
    { label: t("about_stat_farmers"), value: "10,000+", icon: Sprout },
    { label: t("about_stat_consumers"), value: "50,000+", icon: ShoppingBag },
    { label: t("about_stat_buyers"), value: "2,500+", icon: Building2 },
    { label: t("about_stat_orders"), value: "1,00,000+", icon: ShieldCheck },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between antialiased">
      <Navbar />

      <main className="pt-8 pb-20">
        {/* Hero Banner Section */}
        <div className="max-w-7xl mx-auto px-6 text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold uppercase tracking-widest mb-4">
            {t("about_who_we_are")}
          </span>
          <h1 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight leading-tight">
            {t("about_hero_title_1")}{" "}
            <span className="text-emerald-600">{t("about_hero_farmers")}</span>,{" "}
            <span className="text-sky-600">{t("about_hero_buyers")}</span> &{" "}
            <span className="text-amber-600">{t("about_hero_consumers")}</span>
          </h1>
          <p className="mt-6 text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            {t("about_hero_description")}
          </p>
        </div>

        {/* Live Stats Counter Grid */}
        <div className="max-w-7xl mx-auto px-6 mb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {stats.map(({ label, value, icon: Icon }, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all text-center flex flex-col items-center justify-center group"
              >
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Icon size={24} />
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  {value}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Who Benefits Section - 3 Pillars (Farmers, Buyers, Consumers) */}
        <div className="max-w-7xl mx-auto px-6 mb-20">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest">
              {t("about_empowering_everyone")}
            </span>
            <h2 className="text-3xl font-black text-slate-900 mt-2">
              {t("about_who_is_agrivista_for")}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* For Consumers */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs hover:shadow-md transition-all relative overflow-hidden group">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mb-6">
                <ShoppingBag size={26} />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">{t("about_for_consumers_title")}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                {t("about_for_consumers_desc")}
              </p>
            </div>

            {/* For Farmers */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs hover:shadow-md transition-all relative overflow-hidden group">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-6">
                <Sprout size={26} />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">{t("about_for_farmers_title")}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                {t("about_for_farmers_desc")}
              </p>
            </div>

            {/* For Buyers/Businesses */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs hover:shadow-md transition-all relative overflow-hidden group">
              <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center mb-6">
                <Building2 size={26} />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">{t("about_for_buyers_title")}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                {t("about_for_buyers_desc")}
              </p>
            </div>
          </div>
        </div>

        {/* Mission & Vision Section */}
        <div className="max-w-7xl mx-auto px-6 mb-20">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-emerald-900 to-slate-900 rounded-3xl p-8 sm:p-10 text-white shadow-xl relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 opacity-10 text-white">
                <Target size={200} />
              </div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-6 border border-emerald-500/30">
                <Target size={26} />
              </div>
              <h2 className="text-2xl sm:text-3xl font-black mb-4">{t("about_mission_title")}</h2>
              <p className="text-emerald-100/80 leading-relaxed text-sm sm:text-base">
                {t("about_mission_desc")}
              </p>
            </div>

            <div className="bg-gradient-to-br from-sky-900 to-slate-900 rounded-3xl p-8 sm:p-10 text-white shadow-xl relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 opacity-10 text-white">
                <Sprout size={200} />
              </div>
              <div className="w-12 h-12 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center mb-6 border border-sky-500/30">
                <Sprout size={26} />
              </div>
              <h2 className="text-2xl sm:text-3xl font-black mb-4">{t("about_vision_title")}</h2>
              <p className="text-sky-100/80 leading-relaxed text-sm sm:text-base">
                {t("about_vision_desc")}
              </p>
            </div>
          </div>
        </div>

        {/* Consumer Benefits Highlights */}
        <div className="bg-white py-16 border-y border-slate-200/80 mb-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest">
                {t("about_why_shop_with_us")}
              </span>
              <h2 className="text-3xl font-black text-slate-900 mt-2">
                {t("about_what_consumer_gets")}
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="p-3 bg-emerald-100 text-emerald-700 rounded-xl w-fit mb-4">
                  <Sparkles size={24} />
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">{t("about_fresh_title")}</h3>
                <p className="text-slate-600 text-sm">{t("about_fresh_desc")}</p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="p-3 bg-amber-100 text-amber-700 rounded-xl w-fit mb-4">
                  <TrendingUp size={24} />
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">{t("about_fair_prices_title")}</h3>
                <p className="text-slate-600 text-sm">{t("about_fair_prices_desc")}</p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="p-3 bg-sky-100 text-sky-700 rounded-xl w-fit mb-4">
                  <Truck size={24} />
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">{t("about_tracking_title")}</h3>
                <p className="text-slate-600 text-sm">{t("about_tracking_desc")}</p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="p-3 bg-purple-100 text-purple-700 rounded-xl w-fit mb-4">
                  <ShieldCheck size={24} />
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">{t("about_protection_title")}</h3>
                <p className="text-slate-600 text-sm">{t("about_protection_desc")}</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-emerald-600 rounded-3xl p-8 sm:p-12 text-white text-center flex flex-col items-center justify-center shadow-xl relative overflow-hidden">
            <h2 className="text-3xl sm:text-4xl font-black mb-4 relative z-10">
              {t("about_cta_title")}
            </h2>
            <p className="text-emerald-100 max-w-2xl mb-8 relative z-10 text-sm sm:text-base">
              {t("about_cta_desc")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 relative z-10">
              <Link
                to="/marketplace"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-emerald-800 font-extrabold text-sm rounded-full hover:bg-slate-100 transition-all shadow-md gap-2"
              >
                <span>{t("about_cta_browse")}</span>
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center justify-center px-8 py-4 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-sm rounded-full transition-all border border-emerald-500"
              >
                {t("about_cta_register")}
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;