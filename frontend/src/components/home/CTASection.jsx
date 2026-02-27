import { useNavigate } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

const CTASection = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24 bg-gradient-to-r from-green-600 to-emerald-700 text-center text-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold mb-6">
          Ready to Transform Your Farming?
        </h2>
        <p className="mb-8">Join thousands of farmers using FarmSmart today.</p>

        <button
          onClick={() => navigate("/register")}
          className="bg-white text-green-700 px-10 py-4 rounded-full font-semibold flex items-center justify-center mx-auto"
        >
          Get Started <FaArrowRight className="ml-3" />
        </button>
      </div>
    </section>
  );
};

export default CTASection;
