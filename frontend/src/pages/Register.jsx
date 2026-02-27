// import React from "react";
// import paddyVideo from "../assets/paddy.mp4";
// import {
//   FaLeaf,
//   FaUser,
//   FaEnvelope,
//   FaLock,
//   FaArrowRight,
// } from "react-icons/fa";
// import { MdAgriculture } from "react-icons/md";

// const Register = () => {
//   return (
//     <div className="min-h-screen flex relative overflow-hidden">
//       {/* Animated background pattern */}
//       <div className="absolute inset-0 bg-gradient-to-br from-green-900/5 to-emerald-900/10 z-0" />

//       {/* LEFT SIDE - VIDEO */}
//       <div className="hidden lg:block w-1/2 relative overflow-hidden group">
//         {/* Video with modern overlay effects */}
//         <div className="absolute inset-0 bg-gradient-to-br from-green-900/80 via-green-800/50 to-emerald-900/80 z-10 mix-blend-multiply" />

//         <video
//           src={paddyVideo}
//           autoPlay
//           loop
//           muted
//           playsInline
//           className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-10000 ease-in-out"
//         />

//         {/* Animated overlay content */}
//         <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-12">
//           {/* Animated icon */}
//           <div className="animate-bounce-slow mb-6">
//             <MdAgriculture className="text-white text-7xl opacity-90" />
//           </div>

//           <h1 className="text-white text-5xl lg:text-6xl font-bold text-center leading-tight mb-6 drop-shadow-2xl">
//             Smart Agriculture
//             <span className="block text-3xl lg:text-4xl font-light mt-4 text-green-200">
//               🌾 Empowering Farmers with AI
//             </span>
//           </h1>

//           {/* Decorative elements */}
//           <div className="absolute bottom-12 left-12 right-12">
//             <div className="flex justify-center space-x-4">
//               {[1, 2, 3].map((i) => (
//                 <div
//                   key={i}
//                   className="w-2 h-2 bg-white/60 rounded-full animate-pulse"
//                   style={{ animationDelay: `${i * 200}ms` }}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* RIGHT SIDE - REGISTER FORM */}
//       <div className="w-full lg:w-1/2 flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-green-50 p-6 lg:p-12 relative z-10">
//         {/* Decorative leaf elements */}
//         <div className="absolute top-10 right-10 opacity-10">
//           <FaLeaf className="text-green-800 text-8xl rotate-12" />
//         </div>
//         <div className="absolute bottom-10 left-10 opacity-10 transform -scale-x-100">
//           <FaLeaf className="text-green-800 text-8xl -rotate-12" />
//         </div>

//         <div className="bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl p-8 lg:p-12 w-full max-w-md border border-white/50 relative overflow-hidden">
//           {/* Modern gradient border effect */}
//           <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 via-transparent to-emerald-400/20 rounded-3xl" />

//           {/* Content */}
//           <div className="relative z-10">
//             {/* Header with icon */}
//             <div className="text-center mb-8">
//               <div className="inline-block p-4 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-lg mb-4">
//                 <FaUser className="text-white text-3xl" />
//               </div>
//               <h2 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-green-700 to-emerald-800 bg-clip-text text-transparent mb-2">
//                 Create Account
//               </h2>
//               <p className="text-gray-500 text-sm">
//                 Join our smart farming community
//               </p>
//             </div>

//             <form className="space-y-5">
//               {/* Full Name Input */}
//               <div className="group">
//                 <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">
//                   Full Name
//                 </label>
//                 <div className="relative">
//                   <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-green-600 transition-colors" />
//                   <input
//                     type="text"
//                     placeholder="Enter your full name"
//                     className="w-full pl-12 pr-4 py-3.5 bg-gray-50/80 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-100 transition-all duration-300"
//                   />
//                 </div>
//               </div>

//               {/* Email Input */}
//               <div className="group">
//                 <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">
//                   Email Address
//                 </label>
//                 <div className="relative">
//                   <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-green-600 transition-colors" />
//                   <input
//                     type="email"
//                     placeholder="Enter your email"
//                     className="w-full pl-12 pr-4 py-3.5 bg-gray-50/80 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-100 transition-all duration-300"
//                   />
//                 </div>
//               </div>

//               {/* Password Input */}
//               <div className="group">
//                 <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">
//                   Password
//                 </label>
//                 <div className="relative">
//                   <FaLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-green-600 transition-colors" />
//                   <input
//                     type="password"
//                     placeholder="Create a password"
//                     className="w-full pl-12 pr-4 py-3.5 bg-gray-50/80 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-100 transition-all duration-300"
//                   />
//                 </div>
//                 <p className="text-xs text-gray-400 mt-2 ml-1">
//                   Password must be at least 8 characters
//                 </p>
//               </div>

//               {/* Terms and Conditions */}
//               <div className="flex items-center mt-4">
//                 <input
//                   type="checkbox"
//                   id="terms"
//                   className="w-5 h-5 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-green-500 focus:ring-2"
//                 />
//                 <label htmlFor="terms" className="ml-2 text-sm text-gray-600">
//                   I agree to the{" "}
//                   <a
//                     href="#"
//                     className="text-green-600 font-semibold hover:text-green-700 hover:underline"
//                   >
//                     Terms
//                   </a>{" "}
//                   and{" "}
//                   <a
//                     href="#"
//                     className="text-green-600 font-semibold hover:text-green-700 hover:underline"
//                   >
//                     Privacy Policy
//                   </a>
//                 </label>
//               </div>

//               {/* Register Button */}
//               <button
//                 type="submit"
//                 className="w-full bg-gradient-to-r from-green-600 to-emerald-700 text-white py-3.5 rounded-xl font-semibold hover:from-green-700 hover:to-emerald-800 transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl flex items-center justify-center group"
//               >
//                 <span>Create Account</span>
//                 <FaArrowRight className="ml-2 group-hover:translate-x-2 transition-transform duration-300" />
//               </button>
//             </form>

//             {/* Divider */}
//             <div className="relative my-8">
//               <div className="absolute inset-0 flex items-center">
//                 <div className="w-full border-t border-gray-200"></div>
//               </div>
//               <div className="relative flex justify-center text-sm">
//                 <span className="px-4 bg-white text-gray-500">
//                   Or continue with
//                 </span>
//               </div>
//             </div>

//             {/* Social Login */}
//             <div className="grid grid-cols-2 gap-4">
//               <button className="flex items-center justify-center px-4 py-3 border-2 border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all duration-300 group">
//                 <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
//                   <path
//                     fill="#4285F4"
//                     d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
//                   />
//                   <path
//                     fill="#34A853"
//                     d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
//                   />
//                   <path
//                     fill="#FBBC05"
//                     d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
//                   />
//                   <path
//                     fill="#EA4335"
//                     d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
//                   />
//                 </svg>
//                 Google
//               </button>
//               <button className="flex items-center justify-center px-4 py-3 border-2 border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all duration-300">
//                 <svg
//                   className="w-5 h-5 mr-2"
//                   fill="#1877F2"
//                   viewBox="0 0 24 24"
//                 >
//                   <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
//                 </svg>
//                 Facebook
//               </button>
//             </div>

//             {/* Login Link */}
//             <p className="text-center text-sm text-gray-600 mt-8">
//               Already have an account?{" "}
//               <span className="text-green-600 font-semibold cursor-pointer hover:text-green-700 hover:underline transition-all">
//                 Sign in here
//               </span>
//             </p>
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         @keyframes bounce-slow {
//           0%,
//           100% {
//             transform: translateY(0);
//           }
//           50% {
//             transform: translateY(-10px);
//           }
//         }
//         .animate-bounce-slow {
//           animation: bounce-slow 3s infinite;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default Register;

import React from "react";
import { useNavigate } from "react-router-dom";
import paddyVideo from "../assets/paddy.mp4";
import {
  FaLeaf,
  FaUser,
  FaEnvelope,
  FaLock,
  FaArrowRight,
} from "react-icons/fa";
import { MdAgriculture } from "react-icons/md";

const Register = () => {
  const navigate = useNavigate();

  const handleLoginClick = () => {
    navigate("/login");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your registration logic here
    console.log("Registration submitted");
  };

  return (
    <div className="min-h-screen flex relative overflow-hidden">
      {/* Animated background pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-900/5 to-emerald-900/10 z-0" />

      {/* LEFT SIDE - VIDEO */}
      <div className="hidden lg:block w-1/2 relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-green-900/80 via-green-800/50 to-emerald-900/80 z-10 mix-blend-multiply" />

        <video
          src={paddyVideo}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-10000 ease-in-out"
        />

        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-12">
          <div className="animate-bounce-slow mb-6">
            <MdAgriculture className="text-white text-7xl opacity-90" />
          </div>

          <h1 className="text-white text-5xl lg:text-6xl font-bold text-center leading-tight mb-6 drop-shadow-2xl">
            Smart Agriculture
            <span className="block text-3xl lg:text-4xl font-light mt-4 text-green-200">
              🌾 Empowering Farmers with AI
            </span>
          </h1>

          <div className="absolute bottom-12 left-12 right-12">
            <div className="flex justify-center space-x-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-2 h-2 bg-white/60 rounded-full animate-pulse"
                  style={{ animationDelay: `${i * 200}ms` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE - REGISTER FORM */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-green-50 p-6 lg:p-12 relative z-10">
        <div className="absolute top-10 right-10 opacity-10">
          <FaLeaf className="text-green-800 text-8xl rotate-12" />
        </div>
        <div className="absolute bottom-10 left-10 opacity-10 transform -scale-x-100">
          <FaLeaf className="text-green-800 text-8xl -rotate-12" />
        </div>

        <div className="bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl p-8 lg:p-12 w-full max-w-md border border-white/50 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 via-transparent to-emerald-400/20 rounded-3xl" />

          <div className="relative z-10">
            <div className="text-center mb-8">
              <div className="inline-block p-4 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-lg mb-4">
                <FaUser className="text-white text-3xl" />
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-green-700 to-emerald-800 bg-clip-text text-transparent mb-2">
                Create Account
              </h2>
              <p className="text-gray-500 text-sm">
                Join our smart farming community
              </p>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="group">
                <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">
                  Full Name
                </label>
                <div className="relative">
                  <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-green-600 transition-colors" />
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50/80 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-100 transition-all duration-300"
                  />
                </div>
              </div>

              <div className="group">
                <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">
                  Email Address
                </label>
                <div className="relative">
                  <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-green-600 transition-colors" />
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
                  <FaLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-green-600 transition-colors" />
                  <input
                    type="password"
                    placeholder="Create a password"
                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50/80 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-100 transition-all duration-300"
                  />
                </div>
                <p className="text-xs text-gray-400 mt-2 ml-1">
                  Password must be at least 8 characters
                </p>
              </div>

              <div className="flex items-center mt-4">
                <input
                  type="checkbox"
                  id="terms"
                  className="w-5 h-5 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-green-500 focus:ring-2"
                />
                <label htmlFor="terms" className="ml-2 text-sm text-gray-600">
                  I agree to the{" "}
                  <a
                    href="#"
                    className="text-green-600 font-semibold hover:text-green-700 hover:underline"
                  >
                    Terms
                  </a>{" "}
                  and{" "}
                  <a
                    href="#"
                    className="text-green-600 font-semibold hover:text-green-700 hover:underline"
                  >
                    Privacy Policy
                  </a>
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-600 to-emerald-700 text-white py-3.5 rounded-xl font-semibold hover:from-green-700 hover:to-emerald-800 transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl flex items-center justify-center group"
              >
                <span>Create Account</span>
                <FaArrowRight className="ml-2 group-hover:translate-x-2 transition-transform duration-300" />
              </button>
            </form>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">
                  Or continue with
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center px-4 py-3 border-2 border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all duration-300 group">
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Google
              </button>
              <button className="flex items-center justify-center px-4 py-3 border-2 border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all duration-300">
                <svg
                  className="w-5 h-5 mr-2"
                  fill="#1877F2"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                Facebook
              </button>
            </div>

            {/* Login Link - NOW WITH NAVIGATION */}
            <p className="text-center text-sm text-gray-600 mt-8">
              Already have an account?{" "}
              <span
                onClick={handleLoginClick}
                className="text-green-600 font-semibold cursor-pointer hover:text-green-700 hover:underline transition-all inline-flex items-center group"
              >
                Sign in here
                <FaArrowRight className="ml-1 text-xs opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
              </span>
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes bounce-slow {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s infinite;
        }
      `}</style>
    </div>
  );
};

export default Register;