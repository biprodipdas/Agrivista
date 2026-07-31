import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { getPlatformStats } from "@/services/statsService";

const Hero = () => {
  const { t } = useTranslation();
  const [stats, setStats] = useState({
    total_farmers: 0,
    total_buyers: 0,
    total_orders: 0
  });

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await getPlatformStats();
        if (data) {
          setStats(data);
        }
      } catch (error) {
        console.error("Failed to load platform stats:", error);
      }
    };
    loadStats();
  }, []);

  return (
    <section className="w-full min-h-[90vh] bg-gradient-to-br from-green-50 to-white flex items-center justify-center overflow-hidden">
      
      <div className="max-w-7xl w-full mx-auto px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center justify-center" style={{ paddingTop: '20px' }}>

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-xl mx-auto lg:mx-0 flex flex-col justify-center"
        >
          <p className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs uppercase tracking-[0.25em] text-emerald-700 font-semibold">
            {t("Smart AgriTech Platform")}
          </p>

          <h1 className="mt-5 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            {t("Smart Agriculture")}
            <span className="mt-1 block text-green-600">
              {t("Digital Marketplace")}
            </span>
          </h1>

          <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg font-medium">
            {t("AGRIVISTA connects farmers, buyers, and consumers through transparent contracts, secure payments, warehouse management, and direct agricultural trade.")}
          </p>

          {/* BUTTONS */}
          <div className="mt-5 flex flex-wrap gap-4">
            <Button className="bg-green-600 hover:bg-green-700 text-white rounded-full !h-11 !px-6 font-medium text-sm cursor-pointer">
              {t("Explore Platform")}
            </Button>
            <Button
              variant="outline"
              className="bg-white/50 backdrop-blur-sm hover:bg-green-700 text-slate-700 hover:text-white rounded-full !h-11 !px-6 font-medium text-sm cursor-pointer transition-colors"
            >
              {t("Learn More")}
            </Button>
          </div>

          {/* STATS - DYNAMIC VALUES FROM BACKEND */}
          <div className="mt-8 pt-8 grid grid-cols-3 gap-3 sm:gap-6 max-w-md w-full border-t border-slate-100">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-green-600">
                {stats.total_farmers}+
              </h2>
              <p className="text-slate-600 text-sm mt-1 font-medium">{t("Farmers")}</p>
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-green-600">
                {stats.total_buyers}+
              </h2>
              <p className="text-slate-600 text-sm mt-1 font-medium">{t("Buyers")}</p>
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-green-600">
                {stats.total_orders}+
              </h2>
              <p className="text-slate-600 text-sm mt-1 font-medium">{t("Orders")}</p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854"
            alt={t("Farmer Image")}
            className="rounded-3xl shadow-2xl object-cover h-[550px] w-full"
          />

          <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-slate-100">
            <p className="font-semibold text-slate-800">
              {t("Live Crop Monitoring")}
            </p>
            <p className="text-green-600 font-bold mt-2">
              {t("Active Contracts")}: {stats.total_orders}+
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;