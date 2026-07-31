import { useEffect, useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";

import AuthLayout from "@/components/auth/AuthLayout";
import { Button } from "@/components/ui/button";

import api from "@/lib/api";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const portalRole = searchParams.get("role")?.toLowerCase();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem("user");
      const existingUser = raw ? JSON.parse(raw) : null;
      if (existingUser && existingUser.role) {
        const role = String(existingUser.role).toLowerCase();
        if (role === "farmer") {
          navigate("/farmer/dashboard", { replace: true });
        } else if (role === "buyer") {
          navigate("/buyer/dashboard", { replace: true });
        }
      }
    } catch (error) {
      // ignore invalid stored user
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await api.post("/auth/login", formData);

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      // notify other components in this tab that user changed
      try {
        window.dispatchEvent(new Event("userChanged"));
      } catch (e) {
        /* ignore */
      }

      const user = response.data.user;
      const role = user.role.toLowerCase();

      if (role === "admin") {
        navigate("/admin/dashboard", { replace: true });
      } else if (role === "farmer") {
        navigate("/farmer/dashboard", { replace: true });
      } else if (role === "buyer") {
        navigate("/buyer/dashboard", { replace: true });
      } else {
        navigate("/consumer/dashboard", { replace: true });
      }
    } catch (error) {
      alert(error.response?.data?.message || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  const label =
    portalRole === "farmer"
      ? "Farmer Portal"
      : portalRole === "buyer"
      ? "Buyer Portal"
      : "Welcome Back";

  const subtext =
    portalRole === "farmer"
      ? "Login to your AGRIVISTA farmer account"
      : portalRole === "buyer"
      ? "Login to your AGRIVISTA buyer account"
      : "Login to your AGRIVISTA account";

  return (
    <AuthLayout title={label} subtitle={subtext}>
      <form onSubmit={handleSubmit} className="space-y-4 w-full">
        
        {/* Email Input Field */}
        <div>
          <input
            name="email"
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 text-sm outline-none transition-all duration-200 focus:bg-white focus:border-green-500 focus:ring-4 focus:ring-green-500/10 font-medium"
          />
        </div>

        {/* Password Input Field */}
        <div>
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 text-sm outline-none transition-all duration-200 focus:bg-white focus:border-green-500 focus:ring-4 focus:ring-green-500/10 font-medium"
          />
        </div>

        {/* Forgot Password Link */}
         <div className='flex justify-end pr-1'>
         <Link
             to='/forgot-password'
             className='text-xs sm:text-sm text-green-600 hover:text-green-700 font-semibold tracking-wide transition-colors'
          >
             Forgot Password?
          </Link>
          </div>
          
        {/* Submit Button */}
        <div className="pt-2">
          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold text-sm h-12 rounded-xl shadow-md shadow-green-600/10 transition-all duration-200 active:scale-[0.99] disabled:opacity-50 cursor-pointer"
          >
            {loading ? "Logging in..." : "Login"}
          </Button>
        </div>

      </form>
    </AuthLayout>
  );
};

export default Login;