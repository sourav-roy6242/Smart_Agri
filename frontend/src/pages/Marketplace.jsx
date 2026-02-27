import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaShoppingCart,
  FaHeart,
  FaStar,
  FaSearch,
  FaFilter,
} from "react-icons/fa";
import { MdAgriculture } from "react-icons/md";

// Sample product data
const products = [
  {
    id: 1,
    name: "Hybrid Paddy Seeds",
    category: "seeds",
    price: 450,
    unit: "kg",
    image:
      "https://images.unsplash.com/photo-1574943320219-553eb213f72d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    seller: "AgriGen",
    discount: 10,
    inStock: true,
  },
  {
    id: 2,
    name: "Organic Fertilizer",
    category: "fertilizers",
    price: 350,
    unit: "bag",
    image:
      "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    seller: "EcoGrow",
    discount: 15,
    inStock: true,
  },
  {
    id: 3,
    name: "Solar Water Pump",
    category: "equipment",
    price: 12500,
    unit: "piece",
    image:
      "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    seller: "SolarTech",
    discount: 5,
    inStock: true,
  },
  {
    id: 4,
    name: "Drip Irrigation Kit",
    category: "irrigation",
    price: 2800,
    unit: "set",
    image:
      "https://images.unsplash.com/photo-1625244724120-752a6c2b9b9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    seller: "WaterWise",
    discount: 20,
    inStock: true,
  },
  {
    id: 5,
    name: "Wheat Seeds",
    category: "seeds",
    price: 400,
    unit: "kg",
    image:
      "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    rating: 4.4,
    seller: "AgriGen",
    discount: 0,
    inStock: true,
  },
  {
    id: 6,
    name: "Pesticide Spray",
    category: "pesticides",
    price: 650,
    unit: "bottle",
    image:
      "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    rating: 4.3,
    seller: "CropCare",
    discount: 5,
    inStock: false,
  },
];

const categories = [
  "all",
  "seeds",
  "fertilizers",
  "pesticides",
  "equipment",
  "irrigation",
];

const Marketplace = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = products.filter(
    (product) =>
      (selectedCategory === "all" || product.category === selectedCategory) &&
      product.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => navigate("/")}
          className="flex items-center text-green-700 mb-6 hover:underline"
        >
          <FaArrowLeft className="mr-2" /> Back to Home
        </button>

        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <MdAgriculture className="text-5xl text-green-600" />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
              Krishi Bazaar
            </h1>
          </div>
          <button className="bg-green-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-700 flex items-center">
            <FaShoppingCart className="mr-2" /> Cart (0)
          </button>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2 rounded-full font-semibold whitespace-nowrap ${
                  selectedCategory === cat
                    ? "bg-green-600 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.discount > 0 && (
                  <span className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-full text-sm">
                    {product.discount}% OFF
                  </span>
                )}
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-gray-800">{product.name}</h3>
                  <button className="text-gray-400 hover:text-red-500">
                    <FaHeart />
                  </button>
                </div>
                <p className="text-sm text-green-600 mb-2">{product.seller}</p>
                <div className="flex items-center mb-2">
                  <FaStar className="text-yellow-400 mr-1" />
                  <span className="text-sm text-gray-600">
                    {product.rating}
                  </span>
                </div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xl font-bold text-gray-800">
                    ₹{product.price}
                  </span>
                  <span className="text-sm text-gray-500">/{product.unit}</span>
                  {product.inStock ? (
                    <span className="text-green-600 text-sm">In Stock</span>
                  ) : (
                    <span className="text-red-600 text-sm">Out of Stock</span>
                  )}
                </div>
                <button
                  disabled={!product.inStock}
                  className={`w-full py-2 rounded-xl font-semibold flex items-center justify-center ${
                    product.inStock
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  <FaShoppingCart className="mr-2" /> Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="text-center text-gray-500 mt-12">No products found.</p>
        )}
      </div>
    </div>
  );
};

export default Marketplace;
