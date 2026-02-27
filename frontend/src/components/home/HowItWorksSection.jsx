import { FaCamera, FaRobot, FaMedkit } from "react-icons/fa";
import homeVideo2 from "../../assets/home2.mp4";

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0">
        <video
          src={homeVideo2}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center text-white">
        <h2 className="text-4xl font-bold mb-16">How It Works</h2>

        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <FaCamera className="text-6xl text-green-400 mx-auto mb-6" />
            <h3 className="text-2xl font-semibold mb-4">Upload Image</h3>
            <p>Capture or upload crop image from your field.</p>
          </div>

          <div>
            <FaRobot className="text-6xl text-green-400 mx-auto mb-6" />
            <h3 className="text-2xl font-semibold mb-4">AI Analysis</h3>
            <p>Our AI analyzes and detects possible diseases.</p>
          </div>

          <div>
            <FaMedkit className="text-6xl text-green-400 mx-auto mb-6" />
            <h3 className="text-2xl font-semibold mb-4">Get Treatment</h3>
            <p>Receive instant treatment recommendations.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
