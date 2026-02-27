import {
  GiWheat,
  GiCorn,
  GiSunflower,
  GiPlantSeed,
  GiSprout,
} from "react-icons/gi";

const CropsSection = () => {
  const crops = [
    { icon: GiWheat, name: "Wheat" },
    { icon: GiCorn, name: "Corn" },
    { icon: GiSunflower, name: "Sunflower" },
    { icon: GiPlantSeed, name: "Rice" },
    { icon: GiSprout, name: "Vegetables" },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-green-50 to-emerald-50">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-12">
          Supported Crops
        </h2>

        <div className="grid md:grid-cols-5 gap-8">
          {crops.map((crop, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition"
            >
              <crop.icon className="text-4xl text-green-600 mx-auto mb-4" />
              <h3 className="font-semibold text-lg">{crop.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CropsSection;
