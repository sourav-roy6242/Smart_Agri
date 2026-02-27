import {
  GiFertilizerBag,
  GiPoison,
  GiChemicalDrop,
  GiCorn,
} from "react-icons/gi";
import { FaTractor, FaWater, FaArrowRight } from "react-icons/fa";

const ShopSection = () => {
  const productCategories = [
    { icon: GiFertilizerBag, title: "Fertilizers" },
    { icon: GiPoison, title: "Pesticides" },
    { icon: GiChemicalDrop, title: "Herbicides" },
    { icon: GiCorn, title: "Seeds" },
    { icon: FaTractor, title: "Machinery" },
    { icon: FaWater, title: "Irrigation" },
  ];

  return (
    <section id="shop" className="py-32 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-12">
          Shop Farming Essentials
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {productCategories.map((item, index) => (
            <div
              key={index}
              className="bg-green-50 p-10 rounded-3xl shadow-lg hover:shadow-2xl transition"
            >
              <item.icon className="text-5xl text-green-600 mx-auto mb-6" />
              <h3 className="text-2xl font-semibold mb-4">{item.title}</h3>
              <button className="text-green-700 font-semibold flex items-center justify-center mx-auto">
                Explore <FaArrowRight className="ml-2" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShopSection;
