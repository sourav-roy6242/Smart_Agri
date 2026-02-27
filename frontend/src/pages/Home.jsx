// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   FaLeaf,
//   FaChartLine,
//   FaRobot,
//   FaTractor,
//   FaCloudSun,
//   FaWater,
//   FaSeedling,
//   FaArrowRight,
//   FaQuoteLeft,
//   FaUser,
//   FaPhone,
//   FaEnvelope,
//   FaMapMarkerAlt,
//   FaFacebook,
//   FaTwitter,
//   FaInstagram,
//   FaYoutube,
//   FaLinkedin,
//   FaArrowUp,
//   FaShoppingCart,
//   FaVideo,
//   FaCamera,
//   FaBookOpen,
//   FaMedkit,
// } from "react-icons/fa";
// import {
//   MdAgriculture,
//   MdSolarPower,
//   MdPrecisionManufacturing,
//   MdStore,
//   MdLocalFlorist,
// } from "react-icons/md";
// import { WiHumidity, WiStrongWind } from "react-icons/wi";
// import {
//   GiCorn,
//   GiWheat,
//   GiSunflower,
//   GiPlantSeed,
//   GiSprout,
//   GiFarmTractor,
//   GiChemicalDrop,
//   GiFertilizerBag,
//   GiPoison, // ✅ Replaced GiPesticide with GiPoison
// } from "react-icons/gi";
// import homeVideo1 from "../assets/home1.mp4";
// import homeVideo2 from "../assets/home2.mp4";

// const Home = () => {
//   const navigate = useNavigate();
//   const [showScrollTop, setShowScrollTop] = useState(false);
//   const [activeTestimonial, setActiveTestimonial] = useState(0);

//   useEffect(() => {
//     const handleScroll = () => {
//       setShowScrollTop(window.scrollY > 500);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const handleGetStarted = () => {
//     navigate("/register");
//   };

//   const handleLearnMore = () => {
//     navigate("/about");
//   };

//   // Testimonials data (updated to reflect new features)
//   const testimonials = [
//     {
//       id: 1,
//       name: "Rajesh Kumar",
//       role: "Wheat Farmer, Punjab",
//       image: "https://randomuser.me/api/portraits/men/32.jpg",
//       quote:
//         "The AI crop disease detection saved my harvest! I uploaded a photo and got instant remedies. Also bought organic pesticides from the shop – super fast delivery.",
//       rating: 5,
//     },
//     {
//       id: 2,
//       name: "Priya Sharma",
//       role: "Organic Farmer, Maharashtra",
//       image: "https://randomuser.me/api/portraits/women/44.jpg",
//       quote:
//         "Learning hub videos taught me modern techniques. Now I use AI advisor for planting decisions and shop for quality seeds right here. My farm has never been better!",
//       rating: 5,
//     },
//     {
//       id: 3,
//       name: "Amit Patel",
//       role: "Vegetable Grower, Gujarat",
//       image: "https://randomuser.me/api/portraits/men/46.jpg",
//       quote:
//         "From soil testing to pest control – this platform is my farming companion. The AI photo analysis is magical. Profits up 50% in one season!",
//       rating: 5,
//     },
//   ];

//   // Stats counter animation (updated)
//   const stats = [
//     { icon: FaUser, value: "100K+", label: "Happy Farmers" },
//     { icon: FaShoppingCart, value: "10K+", label: "Products Sold" },
//     { icon: FaCamera, value: "50K+", label: "Crops Analyzed" },
//     { icon: FaVideo, value: "500+", label: "Learning Videos" },
//   ];

//   // Product categories for shop preview
//   const productCategories = [
//     {
//       icon: GiFertilizerBag,
//       name: "Fertilizers",
//       color: "from-green-500 to-emerald-500",
//     },
//     { icon: GiPoison, name: "Pesticides", color: "from-red-500 to-rose-500" }, // ✅ Fixed
//     {
//       icon: GiChemicalDrop,
//       name: "Growth Regulators",
//       color: "from-blue-500 to-cyan-500",
//     },
//     { icon: GiCorn, name: "Seeds", color: "from-yellow-500 to-amber-500" },
//     {
//       icon: FaTractor,
//       name: "Equipment",
//       color: "from-purple-500 to-indigo-500",
//     },
//     { icon: FaWater, name: "Irrigation", color: "from-sky-500 to-blue-500" },
//   ];

//   // Learning hub featured videos
//   const featuredVideos = [
//     {
//       title: "Organic Pest Control",
//       duration: "12:30",
//       thumbnail: "https://img.youtube.com/vi/abc123/0.jpg",
//     },
//     {
//       title: "Soil Health Management",
//       duration: "15:45",
//       thumbnail: "https://img.youtube.com/vi/def456/0.jpg",
//     },
//     {
//       title: "AI for Crop Disease",
//       duration: "08:20",
//       thumbnail: "https://img.youtube.com/vi/ghi789/0.jpg",
//     },
//     {
//       title: "Modern Irrigation Tips",
//       duration: "10:15",
//       thumbnail: "https://img.youtube.com/vi/jkl012/0.jpg",
//     },
//   ];

//   return (
//     <div className="relative overflow-x-hidden">
//       {/* SCROLL TO TOP BUTTON */}
//       {showScrollTop && (
//         <button
//           onClick={scrollToTop}
//           className="fixed bottom-8 right-8 z-50 bg-gradient-to-r from-green-600 to-emerald-600 text-white p-4 rounded-full shadow-2xl hover:from-green-700 hover:to-emerald-700 transition-all duration-300 animate-bounce"
//         >
//           <FaArrowUp className="text-xl" />
//         </button>
//       )}

//       {/* NAVIGATION BAR */}
//       <nav className="absolute top-0 left-0 right-0 z-40 bg-transparent backdrop-blur-md border-b border-white/20">
//         <div className="container mx-auto px-6 py-4">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center space-x-2">
//               <MdAgriculture className="text-4xl text-white" />
//               <span className="text-2xl font-bold text-white">FarmSmart</span>
//             </div>

//             <div className="hidden md:flex items-center space-x-8">
//               <a
//                 href="#home"
//                 className="text-white hover:text-green-300 transition-colors"
//               >
//                 Home
//               </a>
//               <a
//                 href="#features"
//                 className="text-white hover:text-green-300 transition-colors"
//               >
//                 Features
//               </a>
//               <a
//                 href="#how-it-works"
//                 className="text-white hover:text-green-300 transition-colors"
//               >
//                 How It Works
//               </a>
//               <a
//                 href="#shop"
//                 className="text-white hover:text-green-300 transition-colors"
//               >
//                 Shop
//               </a>
//               <a
//                 href="#learn"
//                 className="text-white hover:text-green-300 transition-colors"
//               >
//                 Learn
//               </a>
//               <a
//                 href="#ai-detect"
//                 className="text-white hover:text-green-300 transition-colors"
//               >
//                 AI Detect
//               </a>
//               <a
//                 href="#testimonials"
//                 className="text-white hover:text-green-300 transition-colors"
//               >
//                 Testimonials
//               </a>
//               <a
//                 href="#contact"
//                 className="text-white hover:text-green-300 transition-colors"
//               >
//                 Contact
//               </a>
//             </div>

//             <div className="flex items-center space-x-4">
//               <button
//                 onClick={() => navigate("/login")}
//                 className="text-white hover:text-green-300 transition-colors"
//               >
//                 Login
//               </button>
//               <button
//                 onClick={handleGetStarted}
//                 className="bg-white text-green-700 px-6 py-2 rounded-full font-semibold hover:bg-green-50 transition-all duration-300 shadow-lg hover:shadow-xl"
//               >
//                 Sign Up
//               </button>
//             </div>
//           </div>
//         </div>
//       </nav>

//       {/* HERO SECTION WITH VIDEO BACKGROUND */}
//       <section
//         id="home"
//         className="relative h-screen flex items-center justify-center overflow-hidden"
//       >
//         {/* Video Background */}
//         <div className="absolute inset-0 w-full h-full">
//           <video
//             src={homeVideo1}
//             autoPlay
//             loop
//             muted
//             playsInline
//             className="w-full h-full object-cover"
//           />
//           {/* Gradient Overlay */}
//           <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
//         </div>

//         {/* Hero Content */}
//         <div className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto">
//           <div className="animate-float-slow mb-8">
//             <MdAgriculture className="text-8xl md:text-9xl mx-auto text-green-400" />
//           </div>
//           <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
//             <span className="block">Your All-in-One</span>
//             <span className="block text-4xl md:text-5xl lg:text-6xl text-green-300 mt-4">
//               Farming Platform
//             </span>
//           </h1>
//           <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto text-gray-200">
//             Buy farming essentials, learn with expert videos, and get AI-powered
//             crop disease detection. Everything you need to grow better.
//           </p>
//           <div className="flex flex-col sm:flex-row gap-6 justify-center">
//             <button
//               onClick={handleGetStarted}
//               className="group bg-gradient-to-r from-green-500 to-emerald-600 text-white px-10 py-4 rounded-full text-lg font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center justify-center"
//             >
//               Start Your Journey
//               <FaArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
//             </button>
//             <button
//               onClick={handleLearnMore}
//               className="bg-transparent border-2 border-white text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
//             >
//               Watch Demo
//             </button>
//           </div>
//         </div>

//         {/* Scroll Indicator */}
//         <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
//           <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
//             <div className="w-1 h-3 bg-white rounded-full mt-2 animate-scroll" />
//           </div>
//         </div>
//       </section>

//       {/* STATS SECTION */}
//       <section className="relative -mt-20 z-20">
//         <div className="container mx-auto px-6">
//           <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-12 grid grid-cols-2 md:grid-cols-4 gap-8">
//             {stats.map((stat, index) => (
//               <div key={index} className="text-center group">
//                 <div className="inline-block p-4 bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
//                   <stat.icon className="text-4xl text-green-600" />
//                 </div>
//                 <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
//                   {stat.value}
//                 </h3>
//                 <p className="text-gray-600">{stat.label}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* FEATURES SECTION - UPDATED TO NEW FEATURES */}
//       <section
//         id="features"
//         className="py-32 bg-gradient-to-b from-gray-50 to-white"
//       >
//         <div className="container mx-auto px-6">
//           <div className="text-center max-w-3xl mx-auto mb-20">
//             <span className="text-green-600 font-semibold text-lg">
//               SMART FEATURES
//             </span>
//             <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-4 mb-6">
//               Everything a Farmer Needs in One Place
//             </h2>
//             <p className="text-xl text-gray-600">
//               From buying inputs to learning new techniques and detecting crop
//               diseases with AI – we've got you covered.
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {[
//               {
//                 icon: FaShoppingCart,
//                 title: "Farm Store",
//                 description:
//                   "Shop for quality seeds, fertilizers, pesticides, and equipment. Delivered to your doorstep at best prices.",
//                 color: "from-green-500 to-emerald-500",
//               },
//               {
//                 icon: FaCamera,
//                 title: "AI Disease Detection",
//                 description:
//                   "Upload a photo of your crop, and our AI instantly identifies diseases, pests, or deficiencies with treatment recommendations.",
//                 color: "from-purple-500 to-pink-500",
//               },
//               {
//                 icon: FaVideo,
//                 title: "Learning Hub",
//                 description:
//                   "Access hundreds of expert videos on modern farming techniques, crop management, and sustainable practices.",
//                 color: "from-blue-500 to-cyan-500",
//               },
//               {
//                 icon: FaRobot,
//                 title: "AI Crop Advisor",
//                 description:
//                   "Get personalized advice on planting, irrigation, and fertilizer schedules based on your soil and weather data.",
//                 color: "from-yellow-500 to-orange-500",
//               },
//               {
//                 icon: FaCloudSun,
//                 title: "Weather Intelligence",
//                 description:
//                   "Hyper-local forecasts and alerts to help you plan farm activities and protect your crops.",
//                 color: "from-indigo-500 to-purple-500",
//               },
//               {
//                 icon: FaBookOpen,
//                 title: "Expert Articles",
//                 description:
//                   "Read detailed guides and success stories from farmers who transformed their practices with our platform.",
//                 color: "from-red-500 to-rose-500",
//               },
//             ].map((feature, index) => (
//               <div
//                 key={index}
//                 className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
//               >
//                 <div
//                   className={`inline-block p-4 bg-gradient-to-br ${feature.color} rounded-2xl mb-6 shadow-lg`}
//                 >
//                   <feature.icon className="text-4xl text-white" />
//                 </div>
//                 <h3 className="text-2xl font-bold text-gray-800 mb-4">
//                   {feature.title}
//                 </h3>
//                 <p className="text-gray-600 mb-6 leading-relaxed">
//                   {feature.description}
//                 </p>
//                 <a
//                   href="#"
//                   className="text-green-600 font-semibold inline-flex items-center group-hover:text-green-700"
//                 >
//                   Learn More
//                   <FaArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
//                 </a>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* HOW IT WORKS - AI DETECTION FOCUS */}
//       <section id="how-it-works" className="relative py-32 overflow-hidden">
//         <div className="absolute inset-0">
//           <video
//             src={homeVideo2}
//             autoPlay
//             loop
//             muted
//             playsInline
//             className="w-full h-full object-cover"
//           />
//           <div className="absolute inset-0 bg-gradient-to-r from-green-900/65 to-emerald-900/20" />
//         </div>

//         <div className="relative z-10 container mx-auto px-6">
//           <div className="text-center text-white max-w-3xl mx-auto mb-20">
//             <span className="text-green-300 font-semibold text-lg">
//               SIMPLE PROCESS
//             </span>
//             <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
//               How AI Disease Detection Works
//             </h2>
//             <p className="text-xl text-gray-200">
//               Three simple steps to diagnose and treat crop problems instantly
//             </p>
//           </div>

//           <div className="grid md:grid-cols-3 gap-12">
//             {[
//               {
//                 step: "01",
//                 title: "Snap a Photo",
//                 description:
//                   "Take a clear photo of the affected crop leaves or fruits using your phone.",
//                 icon: FaCamera,
//               },
//               {
//                 step: "02",
//                 title: "AI Analysis",
//                 description:
//                   "Our AI instantly identifies the disease, pest, or nutrient deficiency with high accuracy.",
//                 icon: FaRobot,
//               },
//               {
//                 step: "03",
//                 title: "Get Solutions",
//                 description:
//                   "Receive step-by-step treatment advice and buy recommended products directly from our store.",
//                 icon: FaMedkit,
//               },
//             ].map((item, index) => (
//               <div key={index} className="text-center group">
//                 <div className="relative mb-8">
//                   <div className="w-32 h-32 mx-auto bg-white/10 backdrop-blur-lg rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500 border-2 border-white/20">
//                     <item.icon className="text-6xl text-white" />
//                   </div>
//                   <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
//                     {item.step}
//                   </div>
//                 </div>
//                 <h3 className="text-2xl font-bold text-white mb-4">
//                   {item.title}
//                 </h3>
//                 <p className="text-gray-300 leading-relaxed">
//                   {item.description}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* SHOP PREVIEW SECTION */}
//       <section id="shop" className="py-32 bg-white">
//         <div className="container mx-auto px-6">
//           <div className="text-center max-w-3xl mx-auto mb-20">
//             <span className="text-green-600 font-semibold text-lg">
//               FARM STORE
//             </span>
//             <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-4 mb-6">
//               Quality Products at Your Fingertips
//             </h2>
//             <p className="text-xl text-gray-600">
//               Everything you need to nurture your crops, from trusted brands
//             </p>
//           </div>

//           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
//             {productCategories.map((cat, index) => (
//               <div
//                 key={index}
//                 className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
//               >
//                 <div
//                   className={`inline-block p-4 bg-gradient-to-br ${cat.color} rounded-2xl mb-4 group-hover:scale-110 transition-transform`}
//                 >
//                   <cat.icon className="text-3xl text-white" />
//                 </div>
//                 <h3 className="font-bold text-gray-800">{cat.name}</h3>
//                 <p className="text-sm text-green-600 mt-2">Shop Now →</p>
//               </div>
//             ))}
//           </div>

//           <div className="text-center mt-12">
//             <button className="bg-gradient-to-r from-green-600 to-emerald-700 text-white px-10 py-4 rounded-full font-semibold hover:from-green-700 hover:to-emerald-800 transition-all duration-300 transform hover:scale-105 shadow-xl">
//               Visit Full Store
//               <FaArrowRight className="inline ml-3" />
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* LEARNING HUB PREVIEW */}
//       <section
//         id="learn"
//         className="py-32 bg-gradient-to-br from-green-50 to-emerald-50"
//       >
//         <div className="container mx-auto px-6">
//           <div className="text-center max-w-3xl mx-auto mb-20">
//             <span className="text-green-600 font-semibold text-lg">
//               LEARNING HUB
//             </span>
//             <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-4 mb-6">
//               Watch, Learn, and Grow
//             </h2>
//             <p className="text-xl text-gray-600">
//               Expert-led videos on modern farming techniques, pest control, and
//               more
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {featuredVideos.map((video, index) => (
//               <div
//                 key={index}
//                 className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
//               >
//                 <div className="relative">
//                   <img
//                     src={video.thumbnail}
//                     alt={video.title}
//                     className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
//                   />
//                   <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
//                     <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
//                       <FaVideo className="text-white text-2xl" />
//                     </div>
//                   </div>
//                   <span className="absolute bottom-2 right-2 bg-black/70 text-white text-sm px-2 py-1 rounded">
//                     {video.duration}
//                   </span>
//                 </div>
//                 <div className="p-4">
//                   <h3 className="font-bold text-gray-800 text-lg">
//                     {video.title}
//                   </h3>
//                   <p className="text-green-600 text-sm mt-1">Watch Now →</p>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className="text-center mt-12">
//             <button className="bg-gradient-to-r from-green-600 to-emerald-700 text-white px-10 py-4 rounded-full font-semibold hover:from-green-700 hover:to-emerald-800 transition-all duration-300 transform hover:scale-105 shadow-xl">
//               Explore All Videos
//               <FaArrowRight className="inline ml-3" />
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* AI DETECTION DEMO SECTION */}
//       <section id="ai-detect" className="py-32 bg-white">
//         <div className="container mx-auto px-6">
//           <div className="flex flex-col lg:flex-row items-center gap-16">
//             <div className="lg:w-1/2">
//               <div className="relative">
//                 <img
//                   src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
//                   alt="Farmer using phone to scan crop"
//                   className="rounded-3xl shadow-2xl"
//                 />
//                 <div className="absolute -bottom-8 -right-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-3xl p-8 shadow-2xl">
//                   <div className="flex items-center space-x-4">
//                     <FaRobot className="text-white text-5xl" />
//                     <div>
//                       <p className="text-white text-sm">AI Confidence</p>
//                       <p className="text-white text-3xl font-bold">98%</p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="lg:w-1/2">
//               <span className="text-green-600 font-semibold text-lg">
//                 AI DISEASE DETECTION
//               </span>
//               <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-4 mb-6">
//                 Instant Diagnosis from a Single Photo
//               </h2>
//               <p className="text-xl text-gray-600 mb-8">
//                 Just point your phone at a diseased leaf, and our AI will tell
//                 you what's wrong and how to fix it. No more guessing or costly
//                 delays.
//               </p>

//               <div className="space-y-6">
//                 {[
//                   "Detects over 50 crop diseases",
//                   "Identifies pests and nutrient deficiencies",
//                   "Provides organic and chemical treatment options",
//                   "Direct link to buy recommended products",
//                 ].map((item, index) => (
//                   <div key={index} className="flex items-center space-x-4">
//                     <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
//                       <div className="w-2 h-2 bg-green-600 rounded-full" />
//                     </div>
//                     <span className="text-gray-700 text-lg">{item}</span>
//                   </div>
//                 ))}
//               </div>

//               <button className="mt-10 bg-gradient-to-r from-green-600 to-emerald-700 text-white px-8 py-4 rounded-full font-semibold hover:from-green-700 hover:to-emerald-800 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center w-fit">
//                 Try AI Detector Now
//                 <FaArrowRight className="ml-3" />
//               </button>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CROP VARIETIES SECTION - unchanged but can keep */}
//       <section className="py-20 bg-gradient-to-br from-green-50 to-emerald-50">
//         <div className="container mx-auto px-6">
//           <div className="text-center max-w-3xl mx-auto mb-16">
//             <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
//               Crops We Support
//             </h2>
//             <p className="text-xl text-gray-600">
//               Our AI models are trained on 50+ crop varieties with specific
//               algorithms for each
//             </p>
//           </div>

//           <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
//             {[
//               { icon: GiWheat, name: "Wheat", yield: "+45%" },
//               { icon: GiCorn, name: "Corn", yield: "+38%" },
//               { icon: GiSunflower, name: "Sunflower", yield: "+42%" },
//               { icon: GiPlantSeed, name: "Rice", yield: "+35%" },
//               { icon: GiWheat, name: "Barley", yield: "+40%" },
//               { icon: GiSprout, name: "Soybean", yield: "+37%" },
//             ].map((crop, index) => (
//               <div
//                 key={index}
//                 className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition-all duration-300 group"
//               >
//                 <div className="text-5xl text-green-600 mb-4 group-hover:scale-110 transition-transform">
//                   <crop.icon />
//                 </div>
//                 <h3 className="font-bold text-gray-800">{crop.name}</h3>
//                 <p className="text-sm text-green-600 font-semibold mt-2">
//                   Yield: {crop.yield}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* TESTIMONIALS SECTION */}
//       <section id="testimonials" className="py-32 bg-white">
//         <div className="container mx-auto px-6">
//           <div className="text-center max-w-3xl mx-auto mb-20">
//             <span className="text-green-600 font-semibold text-lg">
//               TESTIMONIALS
//             </span>
//             <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-4 mb-6">
//               What Farmers Say About Us
//             </h2>
//             <p className="text-xl text-gray-600">
//               Join thousands of satisfied farmers who have transformed their
//               agricultural practices
//             </p>
//           </div>

//           <div className="grid md:grid-cols-3 gap-8">
//             {testimonials.map((testimonial, index) => (
//               <div
//                 key={testimonial.id}
//                 className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
//               >
//                 <FaQuoteLeft className="text-4xl text-green-300 mb-6" />
//                 <p className="text-gray-700 text-lg mb-8 leading-relaxed italic">
//                   "{testimonial.quote}"
//                 </p>

//                 <div className="flex items-center">
//                   <img
//                     src={testimonial.image}
//                     alt={testimonial.name}
//                     className="w-16 h-16 rounded-full object-cover border-4 border-green-200"
//                   />
//                   <div className="ml-4">
//                     <h4 className="font-bold text-gray-800 text-lg">
//                       {testimonial.name}
//                     </h4>
//                     <p className="text-gray-600 text-sm">{testimonial.role}</p>
//                     <div className="flex mt-1">
//                       {[...Array(testimonial.rating)].map((_, i) => (
//                         <span key={i} className="text-yellow-400 text-sm">
//                           ★
//                         </span>
//                       ))}
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA SECTION */}
//       <section className="relative py-24 overflow-hidden">
//         <div className="absolute inset-0">
//           <img
//             src="https://images.unsplash.com/photo-1464226180484-4a10c169b5d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
//             alt="Farm field"
//             className="w-full h-full object-cover"
//           />
//           <div className="absolute inset-0 bg-gradient-to-r from-green-900/95 to-emerald-900/95" />
//         </div>

//         <div className="relative z-10 container mx-auto px-6 text-center text-white">
//           <h2 className="text-4xl md:text-6xl font-bold mb-8">
//             Ready to Transform Your Farm?
//           </h2>
//           <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto text-gray-200">
//             Join the smart farming revolution today – shop, learn, and detect
//             diseases with AI, all in one platform.
//           </p>
//           <div className="flex flex-col sm:flex-row gap-6 justify-center">
//             <button
//               onClick={handleGetStarted}
//               className="group bg-white text-green-700 px-10 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center justify-center"
//             >
//               Get Started Now
//               <FaArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
//             </button>
//             <button className="bg-transparent border-2 border-white text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition-all duration-300">
//               Contact Sales
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* FOOTER */}
//       <footer id="contact" className="bg-gray-900 text-white">
//         <div className="container mx-auto px-6 py-16">
//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
//             {/* Company Info */}
//             <div>
//               <div className="flex items-center space-x-2 mb-6">
//                 <MdAgriculture className="text-4xl text-green-400" />
//                 <span className="text-2xl font-bold">FarmSmart</span>
//               </div>
//               <p className="text-gray-400 mb-6 leading-relaxed">
//                 Empowering farmers with AI-driven insights, quality products,
//                 and expert knowledge for sustainable agriculture.
//               </p>
//               <div className="flex space-x-4">
//                 <a
//                   href="#"
//                   className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors"
//                 >
//                   <FaFacebook />
//                 </a>
//                 <a
//                   href="#"
//                   className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors"
//                 >
//                   <FaTwitter />
//                 </a>
//                 <a
//                   href="#"
//                   className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors"
//                 >
//                   <FaInstagram />
//                 </a>
//                 <a
//                   href="#"
//                   className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors"
//                 >
//                   <FaLinkedin />
//                 </a>
//                 <a
//                   href="#"
//                   className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors"
//                 >
//                   <FaYoutube />
//                 </a>
//               </div>
//             </div>

//             {/* Quick Links */}
//             <div>
//               <h3 className="text-xl font-bold mb-6">Quick Links</h3>
//               <ul className="space-y-3">
//                 <li>
//                   <a
//                     href="#home"
//                     className="text-gray-400 hover:text-green-400 transition-colors"
//                   >
//                     Home
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href="#features"
//                     className="text-gray-400 hover:text-green-400 transition-colors"
//                   >
//                     Features
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href="#how-it-works"
//                     className="text-gray-400 hover:text-green-400 transition-colors"
//                   >
//                     How It Works
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href="#shop"
//                     className="text-gray-400 hover:text-green-400 transition-colors"
//                   >
//                     Shop
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href="#learn"
//                     className="text-gray-400 hover:text-green-400 transition-colors"
//                   >
//                     Learning Hub
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href="#ai-detect"
//                     className="text-gray-400 hover:text-green-400 transition-colors"
//                   >
//                     AI Detection
//                   </a>
//                 </li>
//               </ul>
//             </div>

//             {/* Services */}
//             <div>
//               <h3 className="text-xl font-bold mb-6">Our Services</h3>
//               <ul className="space-y-3">
//                 <li>
//                   <a
//                     href="#"
//                     className="text-gray-400 hover:text-green-400 transition-colors"
//                   >
//                     AI Crop Advisory
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href="#"
//                     className="text-gray-400 hover:text-green-400 transition-colors"
//                   >
//                     Disease Detection
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href="#"
//                     className="text-gray-400 hover:text-green-400 transition-colors"
//                   >
//                     Farm Store
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href="#"
//                     className="text-gray-400 hover:text-green-400 transition-colors"
//                   >
//                     Video Tutorials
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href="#"
//                     className="text-gray-400 hover:text-green-400 transition-colors"
//                   >
//                     Weather Forecast
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href="#"
//                     className="text-gray-400 hover:text-green-400 transition-colors"
//                   >
//                     Expert Consultation
//                   </a>
//                 </li>
//               </ul>
//             </div>

//             {/* Contact Info */}
//             <div>
//               <h3 className="text-xl font-bold mb-6">Contact Us</h3>
//               <ul className="space-y-4">
//                 <li className="flex items-start space-x-3">
//                   <FaMapMarkerAlt className="text-green-400 mt-1" />
//                   <span className="text-gray-400">
//                     123 Agri-Tech Park, Innovation Street, Bangalore, India
//                   </span>
//                 </li>
//                 <li className="flex items-center space-x-3">
//                   <FaPhone className="text-green-400" />
//                   <span className="text-gray-400">+91 98765 43210</span>
//                 </li>
//                 <li className="flex items-center space-x-3">
//                   <FaEnvelope className="text-green-400" />
//                   <span className="text-gray-400">contact@farmsmart.com</span>
//                 </li>
//               </ul>
//             </div>
//           </div>

//           <div className="border-t border-gray-800 mt-16 pt-8 text-center">
//             <p className="text-gray-400">
//               © 2024 FarmSmart. All rights reserved. |
//               <a href="#" className="hover:text-green-400 ml-2">
//                 Privacy Policy
//               </a>{" "}
//               |
//               <a href="#" className="hover:text-green-400 ml-2">
//                 Terms of Service
//               </a>
//             </p>
//           </div>
//         </div>
//       </footer>

//       <style jsx>{`
//         @keyframes float-slow {
//           0%,
//           100% {
//             transform: translateY(0px);
//           }
//           50% {
//             transform: translateY(-20px);
//           }
//         }

//         @keyframes scroll {
//           0% {
//             transform: translateY(0);
//             opacity: 1;
//           }
//           100% {
//             transform: translateY(15px);
//             opacity: 0;
//           }
//         }

//         .animate-float-slow {
//           animation: float-slow 6s ease-in-out infinite;
//         }

//         .animate-scroll {
//           animation: scroll 2s infinite;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default Home;

import Navbar from "../components/home/Navbar";
import HeroSection from "../components/home/HeroSection";
import StatsSection from "../components/home/StatsSection";
import FeaturesSection from "../components/home/FeaturesSection";
import HowItWorksSection from "../components/home/HowItWorksSection";
import ShopSection from "../components/home/ShopSection";
import LearningSection from "../components/home/LearningSection";
import AIDetectionSection from "../components/home/AIDetectionSection";
import CropsSection from "../components/home/CropsSection";
import TestimonialsSection from "../components/home/TestimonialsSection";
import CTASection from "../components/home/CTASection";
import Footer from "../components/home/Footer";

const Home = () => {
  return (
    <div className="relative overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <HowItWorksSection />
      <ShopSection />
      <LearningSection />
      <AIDetectionSection />
      <CropsSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Home;