import { useNavigate } from "react-router-dom";
import { MdAgriculture } from "react-icons/md";
import { FaArrowRight } from "react-icons/fa";
import homeVideo1 from "../../assets/home1.mp4";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 w-full h-full">
        <video
          src={homeVideo1}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
      </div>

      <div className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto">
        <MdAgriculture className="text-8xl md:text-9xl mx-auto text-green-400" />

        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Your All-in-One Farming Platform
        </h1>

        <button
          onClick={() => navigate("/register")}
          className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-10 py-4 rounded-full text-lg font-semibold flex items-center justify-center mx-auto"
        >
          Start Your Journey
          <FaArrowRight className="ml-3" />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
