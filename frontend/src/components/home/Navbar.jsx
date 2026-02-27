import { useNavigate } from "react-router-dom";
import { MdAgriculture } from "react-icons/md";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-transparent backdrop-blur-md border-b border-white/20">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MdAgriculture className="text-4xl text-white" />
            <span className="text-2xl font-bold text-white">FarmSmart</span>
          </div>
          <div className="flex gap-8">
            <button className="text-white hover:text-green-300 transition-colors">
              Home
            </button>
            <button className="text-white hover:text-green-300 transition-colors">
              Contact
            </button>
            <button className="text-white hover:text-green-300 transition-colors">
              About Us
            </button>

            <button className="text-white hover:text-green-300 transition-colors">
              Search
            </button>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate("/login")}
              className="text-white hover:text-green-300 transition-colors"
            >
              Login
            </button>
            <button
              onClick={() => navigate("/register")}
              className="bg-white text-green-700 px-6 py-2 rounded-full font-semibold"
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
