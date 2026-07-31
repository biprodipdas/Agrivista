import { useState } from "react";
import FarmerSidebar from "@/components/farmer/FarmerSidebar";
import { useTranslation } from "react-i18next";
import { Menu, HelpCircle } from "lucide-react";

const statuses = [
  { title: "Pending", description: "Request submitted and awaiting review.", color: "bg-amber-500" },
  { title: "Accepted", description: "Farmer approved the contract.", color: "bg-blue-500" },
  { title: "Token Paid", description: "Buyer has paid the token deposit.", color: "bg-purple-500" },
  { title: "Growing", description: "Crop is currently growing.", color: "bg-teal-500" },
  { title: "Harvest Ready", description: "Produce is ready for pickup.", color: "bg-emerald-500" },
  { title: "Completed", description: "Contract successfully fulfilled.", color: "bg-slate-500" },
];

const FarmerStatusGuide = () => {
  const { t } = useTranslation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50/60 w-full relative">
      {/* Sidebar Responsive Handling */}
      <div className={`fixed inset-y-0 left-0 z-50 transform ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} md:relative md:translate-x-0 transition-transform duration-300 bg-white`}>
        <FarmerSidebar />
      </div>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <main className="flex-1 p-4 sm:p-6 md:p-8 lg:p-10 w-full overflow-x-hidden">
        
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
              <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-950 tracking-tight flex items-center gap-2">
                {t("Contract Status Guide")}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5 font-medium">
                {t("Understand each stage of the contract lifecycle.")}
              </p>
            </div>
          </div>
        </div>

        {/* Status Guide Grid */}
        <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl">
          {statuses.map((item) => (
            <div 
              key={item.title} 
              className="rounded-2xl border border-slate-100 bg-white p-5 sm:p-6 shadow-xs flex flex-col justify-between group transition-all duration-200 hover:border-slate-200/80"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <span className={`w-2.5 h-2.5 rounded-full ${item.color} shrink-0 shadow-3xs`} />
                  <p className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                    {t(item.title)}
                  </p>
                </div>
                <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
                  {t(item.description)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default FarmerStatusGuide;