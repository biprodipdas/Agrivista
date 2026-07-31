const categories = ["All", "Grains", "Vegetables", "Fruits", "Pulses", "Organic", "Dairy"];

const CategorySection = ({ activeCategory, onCategoryChange }) => {
  return (
    <div className="flex flex-wrap gap-3">
      {categories.map((cat) => {
        const isActive = activeCategory === cat;

        return (
          <button
            key={cat}
            type="button"
            onClick={() => onCategoryChange?.(cat)}
            className={`rounded-full px-4 py-2 text-sm font-semibold shadow-sm transition ${
              isActive
                ? "bg-emerald-600 text-white shadow-emerald-100"
                : "bg-white text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
};

export default CategorySection;