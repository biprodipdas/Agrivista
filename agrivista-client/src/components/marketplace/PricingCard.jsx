const PricingCard = ({
  title,
  price,
  change,
}) => {
  return (
    <div className="bg-white rounded-2xl p-5 shadow">

      <h4 className="text-gray-500">
        {title}
      </h4>

      <h2 className="text-3xl font-bold mt-2">
        ₹{price}
      </h2>

      <p className="text-green-600 mt-1">
        ↑ {change}%
      </p>

    </div>
  );
};

export default PricingCard;