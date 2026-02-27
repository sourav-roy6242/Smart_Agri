import { FaRobot, FaArrowRight } from "react-icons/fa";

const AIDetectionSection = () => {
  return (
    <section id="ai-detect" className="py-32 bg-white text-center">
      <div className="container mx-auto px-6">
        <FaRobot className="text-6xl text-green-600 mx-auto mb-6" />
        <h2 className="text-4xl font-bold text-gray-800 mb-6">
          AI Crop Disease Detection
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto mb-8">
          Upload your crop image and let our AI instantly analyze and provide
          accurate disease detection with recommended solutions.
        </p>

        <button className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-10 py-4 rounded-full font-semibold flex items-center justify-center mx-auto">
          Try AI Detection <FaArrowRight className="ml-3" />
        </button>
      </div>
    </section>
  );
};

export default AIDetectionSection;
