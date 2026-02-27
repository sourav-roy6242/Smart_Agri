import React, { useState } from "react";
import { FaLanguage } from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext";

const LanguageSelector = () => {
  const { currentLanguage, changeLanguage, languages } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-full hover:bg-gray-200"
      >
        <FaLanguage className="text-green-600" />
        <span className="hidden md:inline">
          {languages.find((l) => l.code === currentLanguage)?.name}
        </span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl py-2 z-50 max-h-96 overflow-y-auto">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                changeLanguage(lang.code);
                setIsOpen(false);
              }}
              className={`w-full text-left px-4 py-3 hover:bg-green-50 flex items-center space-x-3 ${
                currentLanguage === lang.code
                  ? "bg-green-100 text-green-700"
                  : ""
              }`}
            >
              <span className="text-2xl">{lang.flag}</span>
              <span>{lang.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSelector;
