import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
import Footer from "@/components/footer/Footer";
import FeatureCard from "@/components/cards/FeatureCard";

import {
  Warehouse,
  ShieldCheck,
  BadgeDollarSign,
  Tractor,
  ShoppingCart,
  Sprout,
  Store,
  Star,
} from "lucide-react";

const StarRating = ({ rating = 5 }) => {
  return (
    <div className="flex items-center space-x-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating ? "text-amber-400 fill-amber-400" : "text-slate-300"
          }`}
        />
      ))}
    </div>
  );
};

const TestimonialCard = ({ testimonial }) => {
  const { t } = useTranslation();

  return (
    <div className="w-full max-w-sm rounded-3xl border border-slate-200/80 bg-white p-8 shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group">
      <div>
        <div className="flex items-center mb-6">
          <img
            src={testimonial.image}
            alt={t(testimonial.name)}
            className="w-14 h-14 rounded-2xl mr-4 object-cover border-2 border-emerald-500/20 group-hover:scale-105 transition-transform"
          />
          <div>
            <h3 className="text-lg font-black text-slate-900 tracking-tight">
              {t(testimonial.name)}
            </h3>
            <p className="text-xs font-bold text-emerald-700 mt-0.5">
              {t(testimonial.role)}
              <br />
              <span className="text-slate-400 font-medium">{t(testimonial.location)}</span>
            </p>
          </div>
        </div>
        <StarRating rating={5} />
        <p className="mt-4 text-sm text-slate-600 leading-relaxed italic">
          "{t(testimonial.quote)}"
        </p>
      </div>
    </div>
  );
};

const HomePage = () => {
  const { t } = useTranslation();

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Organic Farmer",
      location: "California, USA",
      image:
        "https://readdy.ai/api/search-image?query=professional%20portrait%20of%20middle-aged%20female%20farmer%2C%20confident%20smile%2C%20outdoor%20farm%20setting%2C%20natural%20lighting%2C%20wearing%20casual%20farming%20clothes%2C%20authentic%20agricultural%20professional&width=100&height=100&seq=avatar1&orientation=squarish",
      quote:
        "Agrivista has transformed my farming business. The guaranteed contracts give me peace of mind, and I can focus on growing the best quality produce without worrying about finding buyers.",
    },
    {
      name: "Michael Chen",
      role: "Wholesale Buyer",
      location: "Texas, USA",
      image:
        "https://readdy.ai/api/search-image?query=professional%20portrait%20of%20middle-aged%20Asian%20businessman%2C%20friendly%20expression%2C%20business%20casual%20attire%2C%20clean%20background%2C%20professional%20headshot%20style&width=100&height=100&seq=avatar2&orientation=squarish",
      quote:
        "The marketplace feature is incredible. I can source directly from farmers, ensuring freshness and fair pricing. The quality assurance program gives me confidence in every purchase.",
    },
    {
      name: "David Rodriguez",
      role: "Contract Farmer",
      location: "Florida, USA",
      image:
        "https://readdy.ai/api/search-image?query=professional%20portrait%20of%20Hispanic%20male%20farmer%2C%20warm%20smile%2C%20agricultural%20background%2C%20natural%20outdoor%20lighting%2C%20wearing%20work%20shirt%2C%20experienced%20professional&width=100&height=100&seq=avatar3&orientation=squarish",
      quote:
        "Working with Agrivista for 3 years now. The platform is user-friendly, payments are always on time, and the support team is incredibly helpful. Highly recommended for serious farmers.",
    },
  ];

  const rolePanels = [
    {
      icon: Sprout,
      title: "For Farmers",
      text: "List produce, manage orders, and connect directly with verified buyers through a trusted dashboard.",
      accent: "from-emerald-500 to-teal-600",
    },
    {
      icon: ShoppingCart,
      title: "For Buyers",
      text: "Compare rates, place orders, and track fresh inventory with secure purchasing and simple checkout.",
      accent: "from-amber-400 to-orange-500",
    },
    {
      icon: Store,
      title: "For Consumers",
      text: "Explore fresh agricultural products and discover reliable sellers in one clean marketplace view.",
      accent: "from-sky-400 to-indigo-500",
    },
  ];

  const contractSteps = [
    {
      step: "1",
      title: "Register & Get Verified",
      desc: "Create your farmer or buyer profile and complete our verification process for secure transactions.",
    },
    {
      step: "2",
      title: "Browse & Match",
      desc: "Explore available contracts or post your requirements. Our smart matching connects compatible partners.",
    },
    {
      step: "3",
      title: "Sign Contract",
      desc: "Agree on terms including quantity, quality, pricing, and delivery schedules through our secure platform.",
    },
    {
      step: "4",
      title: "Grow & Deliver",
      desc: "Farmers cultivate according to contract specifications while buyers track progress and prepare for delivery.",
    },
  ];

  const marketplaceSteps = [
    {
      step: "1",
      title: "List Your Products",
      desc: "Upload high-quality photos and detailed descriptions of your agricultural products with competitive pricing.",
    },
    {
      step: "2",
      title: "Connect with Buyers",
      desc: "Receive inquiries from verified buyers and negotiate terms directly through our messaging system.",
    },
    {
      step: "3",
      title: "Secure Payment",
      desc: "Complete transactions through our secure payment gateway with buyer protection and seller guarantees.",
    },
    {
      step: "4",
      title: "Arrange Delivery",
      desc: "Coordinate pickup or delivery with integrated logistics partners for seamless product transfer.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50/50 font-sans antialiased">
      <Navbar />

      <Hero />

      {/* Role-based panels */}
      <section className="py-20 relative overflow-hidden bg-gradient-to-b from-emerald-50/40 via-white to-slate-50">
        <div className="mx-auto max-w-7xl px-6 relative z-10">
          <div className="mb-14 text-center">
            <span className="inline-block px-3.5 py-1 rounded-full text-xs uppercase tracking-widest text-emerald-700 bg-emerald-100/60 font-black border border-emerald-200/50">
              {t("Role-based panels")}
            </span>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 md:text-5xl">
              {t("Built for farmers, buyers, and everyday consumers")}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base md:text-lg text-slate-500 font-medium">
              {t("A simple, connected experience for every part of the agricultural supply chain.")}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {rolePanels.map(({ icon: Icon, title, text, accent }) => (
              <article
                key={title}
                className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-xs hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`inline-flex rounded-2xl bg-gradient-to-br ${accent} p-4 text-white shadow-md group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-2xl font-black text-slate-900 tracking-tight">
                    {t(title)}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{t(text)}</p>
                </div>
              </article>
            ))}
          </div>

          {/* SPA Navigation with React Router */}
          <div className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/login?role=farmer"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-2xl bg-emerald-600 px-8 py-4 text-sm font-bold text-white transition-all hover:bg-emerald-700 shadow-md hover:shadow-emerald-600/30 active:scale-95"
            >
              {t("Farmer Portal")}
            </Link>
            <Link
              to="/login?role=buyer"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-2xl border border-slate-300 bg-white px-8 py-4 text-sm font-bold text-slate-800 transition-all hover:bg-slate-50 hover:border-slate-400 shadow-xs hover:shadow-md active:scale-95"
            >
              {t("Buyer Portal")}
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-5xl">
              {t("Powerful Features")}
            </h2>
            <p className="mt-4 text-base md:text-lg text-slate-500 font-medium">
              {t("Everything needed for transparent agricultural trade.")}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={<Tractor size={42} className="text-emerald-600" />}
              title={t("Direct Farming")}
              description={t("Eliminate middlemen and connect farmers directly with global buyers and consumers to ensure fair pricing, higher profit margins, and fresher produce.")}
            />
            <FeatureCard
              icon={<BadgeDollarSign size={42} className="text-emerald-600" />}
              title={t("Secure Payments")}
              description={t("Experience milestone-based smart token transactions and instant final settlement systems, protected by top-tier encryption to guarantee safe and automated payouts.")}
            />
            <FeatureCard
              icon={<Warehouse size={42} className="text-emerald-600" />}
              title={t("Warehouse")}
              description={t("Monitor your stock in real-time with smart IoT-enabled inventory tracking, optimized storage conditions management, and seamless logistics coordination.")}
            />
            <FeatureCard
              icon={<ShieldCheck size={42} className="text-emerald-600" />}
              title={t("Secure Contracts")}
              description={t("Execute tamper-proof digital legal agreements with end-to-end lifecycle tracking, automated compliance verification, and transparent dispute resolution.")}
            />
          </div>
        </div>
      </section>

      {/* How it works section */}
      <section className="py-20 bg-slate-50/60">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-5xl mb-4">
            {t("How It Works")}
          </h2>
          <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto mb-16 font-medium">
            {t("Simple, transparent processes for both contract farming and marketplace trading.")}
          </p>

          <div className="grid grid-cols-1 gap-8 text-left md:grid-cols-2">
            {/* Contract Farming Process */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-xs">
              <h3 className="text-2xl font-black text-slate-900 mb-8 text-center tracking-tight">
                {t("Contract Farming Process")}
              </h3>
              <ul className="space-y-4">
                {contractSteps.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start rounded-2xl border border-slate-100 bg-slate-50/60 p-4 transition-colors hover:bg-slate-100/60"
                  >
                    <span className="w-9 h-9 bg-emerald-600 text-white rounded-xl flex items-center justify-center font-bold text-sm shrink-0 shadow-xs">
                      {item.step}
                    </span>
                    <div className="ml-4">
                      <h4 className="font-bold text-slate-900 text-base">{t(item.title)}</h4>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">{t(item.desc)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Marketplace Trading */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-xs">
              <h3 className="text-2xl font-black text-slate-900 mb-8 text-center tracking-tight">
                {t("Marketplace Trading")}
              </h3>
              <ul className="space-y-4">
                {marketplaceSteps.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start rounded-2xl border border-slate-100 bg-slate-50/60 p-4 transition-colors hover:bg-slate-100/60"
                  >
                    <span className="w-9 h-9 bg-sky-600 text-white rounded-xl flex items-center justify-center font-bold text-sm shrink-0 shadow-xs">
                      {item.step}
                    </span>
                    <div className="ml-4">
                      <h4 className="font-bold text-slate-900 text-base">{t(item.title)}</h4>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">{t(item.desc)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-20 border-t border-slate-200/60">
        <div className="max-w-7xl mx-auto px-6">
          <div className="rounded-[36px] border border-slate-200/80 bg-slate-50/50 p-8 md:p-14 shadow-xs">
            <div className="text-center mb-14">
              <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-5xl">
                {t("What Our Community Says")}
              </h2>
              <p className="mt-4 text-base md:text-lg text-slate-500 max-w-2xl mx-auto font-medium">
                {t("Real stories from farmers and buyers who have found success through AGRIVISTA.")}
              </p>
            </div>
            <div className="flex flex-col md:flex-row justify-center items-center md:items-stretch gap-8 max-w-6xl mx-auto">
              {testimonials.map((testimonial, index) => (
                <TestimonialCard key={index} testimonial={testimonial} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;