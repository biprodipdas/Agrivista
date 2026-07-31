import { useState } from "react";
import { useTranslation } from "react-i18next";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";

const ContactPage = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(t("contact_success_alert"));
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      <Navbar />

      <main className="pt-8 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-14">
            <p className="text-sm uppercase tracking-[0.25em] text-emerald-700 font-bold mb-2">
              {t("contact_get_in_touch")}
            </p>
            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
              {t("contact_title")}
            </h1>
            <p className="mt-3 text-lg text-slate-600 max-w-2xl mx-auto">
              {t("contact_subtitle")}
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-10">
            {/* Contact Info Cards */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-start gap-4">
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{t("email_us")}</h3>
                  <p className="text-xs text-slate-500 mb-1">{t("email_subtext")}</p>
                  <a href="mailto:support@agrivista.com" className="text-sm font-semibold text-emerald-700 hover:underline">
                    support@agrivista.com
                  </a>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-start gap-4">
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{t("call_us")}</h3>
                  <p className="text-xs text-slate-500 mb-1">{t("call_subtext")}</p>
                  <a href="tel:+18001234567" className="text-sm font-semibold text-emerald-700 hover:underline">
                    +1 (800) 123-4567
                  </a>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-start gap-4">
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{t("head_office")}</h3>
                  <p className="text-xs text-slate-500 mb-1">{t("head_office_subtext")}</p>
                  <p className="text-sm text-slate-600 font-medium">
                    {t("head_office_address")}
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <MessageSquare className="text-emerald-600" size={22} />
                <h2 className="text-2xl font-extrabold text-slate-900">{t("send_a_message")}</h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-2">{t("your_name")}</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={t("placeholder_name")}
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-emerald-600 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-2">{t("email_address")}</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={t("placeholder_email")}
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-emerald-600 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-2">{t("subject")}</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder={t("placeholder_subject")}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-emerald-600 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-2">{t("message")}</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={t("placeholder_message")}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-emerald-600 text-sm resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-full flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
                >
                  <span>{t("send_message_button")}</span>
                  <Send size={16} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ContactPage;