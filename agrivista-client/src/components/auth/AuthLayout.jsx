import { Leaf } from "lucide-react";

const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">

      {/* LEFT SIDE */}
      <div className="hidden lg:flex bg-green-600 text-white items-center justify-center p-16 relative overflow-hidden">

        <div className="max-w-lg z-10">

          <div className="flex items-center gap-3 mb-8">
            <Leaf size={40} />
            <h1 className="text-4xl font-bold">
              AGRIVISTA
            </h1>
          </div>

          <h2 className="text-5xl font-bold leading-tight">
            Smart Agriculture For A Better Future
          </h2>

          <p className="mt-6 text-green-100 text-lg leading-relaxed">
            Connect farmers, buyers, and consumers through
            secure digital contracts and transparent trade.
          </p>

        </div>

        {/* Background circles */}
        <div className="absolute w-96 h-96 bg-white/10 rounded-full -top-10 -left-10"></div>
        <div className="absolute w-80 h-80 bg-white/10 rounded-full bottom-0 right-0"></div>

      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center justify-center p-6 bg-slate-50">

        <div className="w-full max-w-md bg-white p-10 rounded-3xl shadow-2xl border">

          <h2 className="text-4xl font-bold text-slate-900">
            {title}
          </h2>

          <p className="text-slate-500 mt-3 mb-8">
            {subtitle}
          </p>

          {children}

        </div>

      </div>

    </div>
  );
};

export default AuthLayout;