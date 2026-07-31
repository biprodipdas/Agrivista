import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Leaf,
  ShoppingCart,
  Heart,
  User as UserIcon,
  Edit3,
  LayoutDashboard,
  LogOut,
  Globe,
  ChevronDown,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next"; // i18n Hook

import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // i18next translation hook
  const { t, i18n } = useTranslation();

  // 🌐 Custom Language Dropdown State
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);

  const languages = [
    { code: "en", name: "English" },
    { code: "bn", name: "বাংলা" },
    { code: "hi", name: "हिंदी" },
  ];

  const handleLanguageSelect = (langCode) => {
    i18n.changeLanguage(langCode);
    setIsLangDropdownOpen(false);
  };

  const navLinks = [
    { label: t("home"), to: "/" },
    { label: t("about"), to: "/about" },
    { label: t("marketplace"), to: "/marketplace" },
    { label: t("contact"), to: "/contact" },
  ];

  // Profile Modal Open/Close State
  const [showProfileModal, setShowProfileModal] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("user");
      if (raw) setUser(JSON.parse(raw));
    } catch (e) {
      setUser(null);
    }
    const onUserChanged = () => {
      try {
        const raw = localStorage.getItem("user");
        setUser(raw ? JSON.parse(raw) : null);
      } catch (e) {
        setUser(null);
      }
    };

    window.addEventListener("userChanged", onUserChanged);
    return () => window.removeEventListener("userChanged", onUserChanged);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setShowProfileModal(false);
    navigate("/", { replace: true });
  };

  // Helper logic to check if current logged in user is a consumer
  const isConsumer = user?.role?.toLowerCase() === "consumer";

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-emerald-100 bg-white/95 shadow-xs backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 md:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="rounded-2xl bg-emerald-100 p-2 text-emerald-700 shadow-xs">
            <Leaf className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight text-emerald-800 md:text-2xl">
              AGRIVISTA
            </h1>
          </div>
        </Link>

        {/* NAV LINKS */}
        <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50/90 p-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="rounded-full px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-emerald-100 hover:text-emerald-800"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* DESKTOP RIGHT ACTIONS */}
        <div className="hidden items-center gap-3 md:flex">
          {/* 🌐 CUSTOM LANGUAGE SWITCHER DROPDOWN */}
          <div className="relative">
            <button
              onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
              className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-2 shadow-xs transition hover:border-emerald-300 hover:bg-slate-50 font-medium text-xs text-slate-700 cursor-pointer"
            >
              <Globe className="h-4 w-4 text-emerald-600" />
              <span>
                {languages.find((lang) => lang.code === i18n.language)?.name ||
                  "English"}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-slate-500 transition-transform duration-200 ${
                  isLangDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Custom Dropdown Menu */}
            {isLangDropdownOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setIsLangDropdownOpen(false)}
                />

                <div className="absolute right-0 mt-2 w-36 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-20 transition-all animate-in zoom-in-95 duration-150">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => handleLanguageSelect(lang.code)}
                      className={`w-full text-left px-4 py-2 text-xs transition-colors flex items-center justify-between cursor-pointer ${
                        i18n.language === lang.code
                          ? "bg-emerald-50 text-emerald-700 font-bold"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      }`}
                    >
                      {lang.name}
                      {i18n.language === lang.code && (
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      )}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* DESKTOP WISHLIST & CART: Only visible to logged in CONSUMERS */}
          {isConsumer && (
            <>
              <Link
                to="/wishlist"
                className="relative inline-flex items-center rounded-full border border-slate-200 bg-white p-3 text-slate-700 shadow-xs transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
              >
                <Heart className="h-5 w-5 text-red-500" />
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-lg">
                  {wishlistCount}
                </span>
              </Link>

              <Link
                to="/cart"
                className="relative inline-flex items-center rounded-full border border-slate-200 bg-white p-3 text-slate-700 shadow-xs transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
              >
                <ShoppingCart className="h-5 w-5" />
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-[10px] font-bold text-white shadow-lg">
                  {cartCount}
                </span>
              </Link>
            </>
          )}

          {user ? (
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                className="rounded-full text-emerald-700 font-bold hover:bg-emerald-50 cursor-pointer"
                onClick={() => setShowProfileModal(true)}
              >
                {user.name}
              </Button>
              <button
                onClick={handleLogout}
                className="rounded-full bg-red-500 px-4 py-2 text-white font-medium hover:bg-red-600 transition flex items-center gap-1.5 text-sm cursor-pointer"
              >
                <LogOut className="h-4 w-4" /> {t("logout")}
              </button>
            </div>
          ) : (
            <>
              <Link to="/login">
                <Button
                  variant="outline"
                  className="rounded-full border-emerald-200 bg-white text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800 cursor-pointer"
                >
                  {t("login")}
                </Button>
              </Link>
              <Link to="/register">
                <Button className="rounded-full bg-emerald-600 hover:bg-emerald-700 cursor-pointer">
                  {t("register")}
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* MOBILE MENU TOGGLE BUTTON */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white p-2 text-slate-700 shadow-xs md:hidden cursor-pointer"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* --- DESKTOP PROFILE POPUP MODAL --- */}
      {showProfileModal && user && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/40 backdrop-blur-xs animate-in fade-in duration-200 p-4">
          <div
            className="absolute inset-0"
            onClick={() => setShowProfileModal(false)}
          />
          <div
            className="relative w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl border border-slate-100 text-center transform transition-all animate-in zoom-in-95 duration-200 z-10 max-h-[90vh] overflow-y-auto"
            style={{ position: "absolute", top: "8px" }}
          >
            <button
              onClick={() => setShowProfileModal(false)}
              className="absolute right-5 top-5 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 shadow-inner">
              <UserIcon className="h-8 w-8" />
            </div>

            {user.role?.toLowerCase() === "farmer" && (
              <span className="inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-700 border border-amber-200/50">
                🌾 {t("farmer_account")}
              </span>
            )}
            {user.role?.toLowerCase() === "buyer" && (
              <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700 border border-blue-200/50">
                🛒 {t("buyer_account")}
              </span>
            )}
            {isConsumer && (
              <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700 border border-emerald-200/50">
                🧑‍🌾 {t("consumer_account")}
              </span>
            )}
            {!["farmer", "buyer", "consumer"].includes(
              user.role?.toLowerCase()
            ) && (
              <span className="inline-block rounded-full bg-slate-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-700 border border-slate-200/50">
                👤 {user.role} {t("profile")}
              </span>
            )}

            <div className="mt-6 space-y-3.5 text-left">
              <div className="border-b border-slate-100 pb-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  {t("full_name")}
                </label>
                <p className="text-base font-semibold text-slate-800">
                  {user.name}
                </p>
              </div>

              <div className="border-b border-slate-100 pb-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  {t("email_address")}
                </label>
                <p className="text-sm font-medium text-slate-600 break-all">
                  {user.email}
                </p>
              </div>

              <div className="border-b border-slate-100 pb-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  {t("phone_number")}
                </label>
                <p className="text-sm font-medium text-slate-700">
                  {user.phone ? user.phone : t("not_provided")}
                </p>
              </div>

              <div className="border-b border-slate-100 pb-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  {t("address_location")}
                </label>
                <p className="text-sm font-medium text-slate-700">
                  {user.address || user.location
                    ? user.address || user.location
                    : t("not_provided")}
                </p>
              </div>

              <div className="flex items-center justify-between pt-1">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wide text-slate-400 block">
                    {t("status")}
                  </label>
                  <p className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 mt-0.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>{" "}
                    {t("active_verified")}
                  </p>
                </div>
                <div className="text-right">
                  <label className="text-[10px] font-bold uppercase tracking-wide text-slate-400 block">
                    {t("workspace")}
                  </label>
                  <span className="text-xs font-semibold text-slate-500 capitalize">
                    {user.role} {t("space")}
                  </span>
                </div>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="mt-6 space-y-2">
              {isConsumer && (
                <Button
                  variant="outline"
                  className="w-full rounded-2xl border-emerald-300 text-emerald-700 hover:bg-emerald-50 font-bold flex items-center justify-center gap-2 cursor-pointer"
                  onClick={() => {
                    setShowProfileModal(false);
                    navigate("/consumer/profile");
                  }}
                >
                  <Edit3 className="h-4 w-4 text-emerald-600" />{" "}
                  {t("edit_profile")}
                </Button>
              )}

              <Button
                className="w-full rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-md shadow-emerald-600/10 transition flex items-center justify-center gap-2 cursor-pointer"
                onClick={() => {
                  setShowProfileModal(false);
                  const role = user.role?.toLowerCase();
                  if (role === "buyer") navigate("/buyer/dashboard");
                  else if (role === "farmer") navigate("/farmer/dashboard");
                  else navigate("/consumer/dashboard");
                }}
              >
                <LayoutDashboard className="h-4 w-4" />
                {isConsumer ? t("go_consumer_dashboard") : t("go_dashboard")}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* MOBILE RESPONSIVE NAVIGATION BLOCK */}
      {open && (
        <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-4 shadow-md md:hidden">
          <div className="flex flex-col gap-2">
            {/* 🌐 MOBILE CUSTOM LANGUAGE SWITCHER */}
            <div className="mb-2 flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5">
              <span className="text-xs font-bold text-slate-600 flex items-center gap-2">
                <Globe className="h-4 w-4 text-emerald-600" /> {t("language")}
              </span>
              <div className="flex gap-1">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLanguageSelect(lang.code)}
                    className={`px-2.5 py-1 text-xs font-bold rounded-xl transition cursor-pointer ${
                      i18n.language === lang.code
                        ? "bg-emerald-600 text-white shadow-xs"
                        : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {lang.name}
                  </button>
                ))}
              </div>
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="rounded-2xl px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-800"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            {/* MOBILE WISHLIST & CART: Only visible to logged in CONSUMERS */}
            {isConsumer && (
              <>
                <Link
                  to="/wishlist"
                  className="mt-2 flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-semibold text-slate-700"
                  onClick={() => setOpen(false)}
                >
                  <span className="inline-flex items-center gap-2">
                    <Heart className="h-4 w-4 text-red-500" /> {t("wishlist")}
                  </span>
                  <span className="rounded-full bg-red-500 px-2 py-0.5 text-xs text-white">
                    {wishlistCount}
                  </span>
                </Link>

                <Link
                  to="/cart"
                  className="mt-2 flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-semibold text-slate-700"
                  onClick={() => setOpen(false)}
                >
                  <span className="inline-flex items-center gap-2">
                    <ShoppingCart className="h-4 w-4" /> {t("cart")}
                  </span>
                  <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-xs text-white">
                    {cartCount}
                  </span>
                </Link>
              </>
            )}

            <div className="mt-2 grid gap-2">
              {user ? (
                <div className="grid gap-2">
                  <Button
                    variant="outline"
                    className="w-full rounded-2xl border-emerald-200 bg-white text-emerald-700 font-semibold cursor-pointer"
                    onClick={() => {
                      setOpen(false);
                      setShowProfileModal(true);
                    }}
                  >
                    {user.name} ({t("view_profile")})
                  </Button>
                  <button
                    onClick={() => {
                      setOpen(false);
                      handleLogout();
                    }}
                    className="w-full rounded-2xl bg-red-500 py-3 text-white font-semibold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" /> {t("logout")}
                  </button>
                </div>
              ) : (
                <>
                  <Link to="/login" onClick={() => setOpen(false)}>
                    <Button
                      variant="outline"
                      className="w-full rounded-2xl border-emerald-200 bg-white text-emerald-700"
                    >
                      {t("login")}
                    </Button>
                  </Link>
                  <Link to="/register" onClick={() => setOpen(false)}>
                    <Button className="w-full rounded-2xl bg-emerald-600 text-white">
                      {t("register")}
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;