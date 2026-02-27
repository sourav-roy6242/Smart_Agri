import { MdAgriculture } from "react-icons/md";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-6 text-center">
        <MdAgriculture className="text-5xl text-green-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold mb-4">FarmSmart</h3>

        <div className="flex justify-center space-x-6 mb-6">
          <FaFacebook className="cursor-pointer hover:text-green-400" />
          <FaTwitter className="cursor-pointer hover:text-green-400" />
          <FaInstagram className="cursor-pointer hover:text-green-400" />
          <FaLinkedin className="cursor-pointer hover:text-green-400" />
          <FaYoutube className="cursor-pointer hover:text-green-400" />
        </div>

        <p className="text-gray-400">© 2025 FarmSmart. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
