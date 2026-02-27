import { FaVideo, FaArrowRight } from "react-icons/fa";

const LearningSection = () => {
  const featuredVideos = [
    "Modern Irrigation Techniques",
    "Organic Farming Guide",
    "Maximizing Crop Yield",
  ];

  return (
    <section
      id="learn"
      className="py-32 bg-gradient-to-br from-green-50 to-emerald-50"
    >
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-12">Learning Hub</h2>

        <div className="grid md:grid-cols-3 gap-10">
          {featuredVideos.map((video, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition"
            >
              <FaVideo className="text-4xl text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">{video}</h3>
              <button className="text-green-700 font-semibold flex items-center justify-center mx-auto">
                Watch Now <FaArrowRight className="ml-2" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LearningSection;
