import { FaUser, FaShoppingCart, FaCamera, FaVideo } from "react-icons/fa";

const StatsSection = () => {
  const stats = [
    { icon: FaUser, value: "100K+", label: "Happy Farmers" },
    { icon: FaShoppingCart, value: "10K+", label: "Products Sold" },
    { icon: FaCamera, value: "50K+", label: "Crops Analyzed" },
    { icon: FaVideo, value: "500+", label: "Learning Videos" },
  ];

  return (
    <section className="relative -mt-20 z-20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 text-center shadow-xl hover:shadow-2xl transition"
            >
              <stat.icon className="text-4xl text-green-600 mx-auto mb-4" />
              <h3 className="text-3xl font-bold text-gray-800">{stat.value}</h3>
              <p className="text-gray-600 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
