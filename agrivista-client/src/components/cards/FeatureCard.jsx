const FeatureCard = ({ icon, title, description }) => {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-lg hover:-translate-y-3 w-full max-w-sm">

      <div className="text-green-600 mb-5">
        {icon}
      </div>

      <h3 className="text-2xl font-bold mb-4">
        {title}
      </h3>

      <p className="text-slate-600 leading-relaxed">
        {description}
      </p>

    </div>
  );
};

export default FeatureCard;