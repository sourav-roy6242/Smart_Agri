import React from "react";
import { useNavigate } from "react-router-dom";
import paddyVideo from "../assets/paddy.mp4";
import {
  FaLeaf,
  FaUser,
  FaLock,
  FaArrowRight,
  FaGoogle,
  FaFacebookF,
} from "react-icons/fa";
import { MdAgriculture } from "react-icons/md";
import { HiOutlineMail } from "react-icons/hi";

const Login = () => {
  const navigate = useNavigate();

  const handleRegisterClick = () => {
    navigate("/register");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your login logic here
    console.log("Login submitted");
  };

  return (
    <div className="min-h-screen flex relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-green-900/5 to-emerald-900/10 z-0" />

      {/* LEFT SIDE - VIDEO */}
      <div className="hidden lg:block w-1/2 relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-green-900/80 via-green-800/60 to-emerald-900/80 z-10 mix-blend-multiply" />

        <video
          src={paddyVideo}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-10000 ease-in-out"
        />

        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-12">
          <div className="animate-float mb-8">
            <div className="relative">
              <MdAgriculture className="text-white text-8xl opacity-90" />
              <div className="absolute -inset-4 bg-white/20 rounded-full blur-xl animate-pulse" />
            </div>
          </div>

          <h1 className="text-white text-5xl lg:text-7xl font-bold text-center leading-tight mb-6 drop-shadow-2xl">
            Welcome Back
            <span className="block text-2xl lg:text-3xl font-light mt-4 text-green-200">
              Continue Your Smart Farming Journey 🌱
            </span>
          </h1>

          <div className="absolute bottom-12 left-12 right-12">
            <div className="flex justify-center gap-3">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-2 h-2 bg-white/60 rounded-full animate-ping"
                  style={{
                    animationDelay: `${i * 200}ms`,
                    animationDuration: "2s",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE - LOGIN FORM */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-green-50 p-6 lg:p-12 relative z-10">
        <div className="absolute top-10 right-10 opacity-10 rotate-12 animate-pulse-slow">
          <FaLeaf className="text-green-800 text-8xl" />
        </div>
        <div className="absolute bottom-10 left-10 opacity-10 -rotate-12 animate-pulse-slow animation-delay-1000">
          <FaLeaf className="text-green-800 text-8xl transform -scale-x-100" />
        </div>

        <div className="bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl p-8 lg:p-12 w-full max-w-md border border-white/50 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 via-transparent to-emerald-400/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

          <div className="relative z-10">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-3xl shadow-lg mb-4 transform rotate-3 hover:rotate-6 transition-transform duration-300">
                <FaUser className="text-white text-4xl" />
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-green-700 to-emerald-800 bg-clip-text text-transparent mb-2">
                Welcome Back
              </h2>
              <p className="text-gray-500 text-sm">
                Please enter your details to sign in
              </p>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="group">
                <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <HiOutlineMail className="h-5 w-5 text-gray-400 group-focus-within:text-green-600 transition-colors" />
                  </div>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50/80 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-100 transition-all duration-300"
                  />
                </div>
              </div>

              <div className="group">
                <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <FaLock className="h-5 w-5 text-gray-400 group-focus-within:text-green-600 transition-colors" />
                  </div>
                  <input
                    type="password"
                    placeholder="Enter your password"
                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50/80 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-100 transition-all duration-300"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between mt-4">
                <label className="flex items-center cursor-pointer group">
                  <input
                    type="checkbox"
                    className="w-5 h-5 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-green-500 focus:ring-2 cursor-pointer"
                  />
                  <span className="ml-2 text-sm text-gray-600 group-hover:text-gray-900 transition-colors">
                    Remember me
                  </span>
                </label>

                <a
                  href="#"
                  className="text-sm font-medium text-green-600 hover:text-green-700 hover:underline transition-all"
                >
                  Forgot password?
                </a>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-600 to-emerald-700 text-white py-3.5 rounded-xl font-semibold hover:from-green-700 hover:to-emerald-800 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl flex items-center justify-center group relative overflow-hidden"
              >
                <span className="relative z-10">Sign In</span>
                <FaArrowRight className="ml-2 group-hover:translate-x-2 transition-transform duration-300 relative z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-green-700 to-emerald-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
            </form>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500 font-medium">
                  Or continue with
                </span>
              </div>
            </div>

            {/* Social Login - NO HOVER EFFECTS */}
            <div className="grid grid-cols-2 gap-4">
              {/* Google Button - No hover effects */}
              <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-xl bg-white text-gray-700">
                <FaGoogle className="w-5 h-5 mr-2 text-red-500" />
                <span>Google</span>
              </button>

              {/* Facebook Button - No hover effects */}
              <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-xl bg-white text-gray-700">
                <FaFacebookF className="w-5 h-5 mr-2 text-blue-600" />
                <span>Facebook</span>
              </button>
            </div>

            {/* Register Link */}
            <div className="mt-8 pt-6 border-t border-gray-100">
              <div className="flex items-center justify-center gap-2">
                <span className="text-sm text-gray-600">
                  Don't have an account?
                </span>
                <span
                  onClick={handleRegisterClick}
                  className="text-sm font-semibold text-green-600 cursor-pointer hover:text-green-700 hover:underline inline-flex items-center group"
                >
                  Create account
                  <FaArrowRight className="ml-1 text-xs group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100">
              <p className="text-xs text-gray-500 mb-2 flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
                Demo Credentials:
              </p>
              <div className="flex flex-col space-y-1 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-gray-600">Email:</span>
                  <span className="text-gray-500">farmer@smartagri.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-medium text-gray-600">Password:</span>
                  <span className="text-gray-500">••••••••</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 0.1;
          }
          50% {
            opacity: 0.15;
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }

        .animation-delay-1000 {
          animation-delay: 1000ms;
        }
      `}</style>
    </div>
  );
};

export default Login;
