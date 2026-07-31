const FarmerStats = () => {

  const stats = [
    {
      title: "Total Products",
      value: 12,
    },
    {
      title: "Orders",
      value: 35,
    },
    {
      title: "Revenue",
      value: "₹25,000",
    },
    {
      title: "Rating",
      value: "4.8",
    },
  ];

  return (
    <div className="grid md:grid-cols-4 gap-6">

      {stats.map((item, index) => (

        <div
          key={index}
          className="bg-white p-6 rounded-xl shadow"
        >

          <h3 className="text-gray-500">
            {item.title}
          </h3>

          <p className="text-3xl font-bold mt-2">
            {item.value}
          </p>

        </div>

      ))}

    </div>
  );
};

export default FarmerStats;