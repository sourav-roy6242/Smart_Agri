import {
  FaShoppingCart,
  FaCamera,
  FaRobot,
  FaCloudSun,
  FaBookOpen,
} from "react-icons/fa";

const FeaturesSection = () => {
  const features = [
    {
      icon: FaShoppingCart,
      title: "Smart Marketplace",
      desc: "Buy seeds, fertilizers, and tools from trusted sellers.",
    },
    {
      icon: FaCamera,
      title: "Crop Monitoring",
      desc: "Upload crop images and monitor health easily.",
    },
    {
      icon: FaRobot,
      title: "AI Detection",
      desc: "Detect crop diseases instantly using AI.",
    },
    {
      icon: FaCloudSun,
      title: "Weather Insights",
      desc: "Stay updated with real-time farming weather data.",
    },
    {
      icon: FaBookOpen,
      title: "Learning Hub",
      desc: "Access farming tutorials and expert guidance.",
    },
  ];

  return (
    <section
      id="features"
      className="py-32 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-12">
          Powerful Features
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl transition"
            >
              <feature.icon className="text-5xl text-green-600 mx-auto mb-6" />
              <h3 className="text-2xl font-semibold mb-4">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
