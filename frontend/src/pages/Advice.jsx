import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaCamera, FaArrowLeft, FaSpinner } from "react-icons/fa";
import { MdAgriculture } from "react-icons/md";

const Advice = () => {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      setPreview(URL.createObjectURL(file));
      setResult(null);
    }
  };

  const handleSubmit = async () => {
    if (!selectedImage) return;
    setLoading(true);
    // Simulate AI detection (replace with actual API call)
    setTimeout(() => {
      setResult({
        disease: "Brown Spot",
        confidence: 98,
        solution:
          "Apply fungicide (Carbendazim) at 2g/liter. Maintain proper spacing and avoid waterlogging.",
        prevention:
          "Use resistant varieties, crop rotation, and seed treatment.",
      });
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 p-6">
      {/* Header */}
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate("/")}
          className="flex items-center text-green-700 mb-6 hover:underline"
        >
          <FaArrowLeft className="mr-2" /> Back to Home
        </button>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
          <div className="flex items-center gap-3 mb-8">
            <MdAgriculture className="text-5xl text-green-600" />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
              Crop Disease Detection
            </h1>
          </div>

          <p className="text-gray-600 mb-8">
            Upload a clear photo of the affected crop. Our AI will identify the
            disease and suggest solutions in your language.
          </p>

          {/* Upload Area */}
          <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-green-500 transition cursor-pointer mb-8">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
              id="cropImage"
            />
            <label htmlFor="cropImage" className="cursor-pointer block">
              {preview ? (
                <img
                  src={preview}
                  alt="Preview"
                  className="max-h-64 mx-auto rounded-lg"
                />
              ) : (
                <>
                  <FaCamera className="text-6xl text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-sm text-gray-400 mt-2">
                    PNG, JPG up to 10MB
                  </p>
                </>
              )}
            </label>
          </div>

          {/* Submit Button */}
          {selectedImage && !result && (
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 rounded-xl font-semibold hover:from-green-700 hover:to-emerald-700 transition flex items-center justify-center"
            >
              {loading ? (
                <FaSpinner className="animate-spin mr-2" />
              ) : (
                <FaCamera className="mr-2" />
              )}
              {loading ? "Analyzing..." : "Detect Disease"}
            </button>
          )}

          {/* Result Display */}
          {result && (
            <div className="mt-8 bg-green-50 border border-green-200 rounded-xl p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Detection Result
              </h2>
              <div className="space-y-4">
                <div>
                  <span className="font-semibold">Disease:</span>{" "}
                  {result.disease}
                </div>
                <div>
                  <span className="font-semibold">Confidence:</span>{" "}
                  {result.confidence}%
                </div>
                <div>
                  <span className="font-semibold">Solution:</span>{" "}
                  {result.solution}
                </div>
                <div>
                  <span className="font-semibold">Prevention:</span>{" "}
                  {result.prevention}
                </div>
              </div>
              <button
                onClick={() => {
                  setSelectedImage(null);
                  setPreview(null);
                  setResult(null);
                }}
                className="mt-6 text-green-600 hover:underline"
              >
                Upload Another Image
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Advice;
