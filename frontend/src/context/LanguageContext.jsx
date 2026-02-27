import React, { createContext, useState, useContext } from "react";

const languages = [
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "hi", name: "हिन्दी", flag: "🇮🇳" },
  { code: "bn", name: "বাংলা", flag: "🇧🇩" },
  { code: "te", name: "తెలుగు", flag: "🇮🇳" },
  { code: "ta", name: "தமிழ்", flag: "🇮🇳" },
  { code: "mr", name: "मराठी", flag: "🇮🇳" },
  { code: "gu", name: "ગુજરાતી", flag: "🇮🇳" },
  { code: "kn", name: "ಕನ್ನಡ", flag: "🇮🇳" },
  { code: "ml", name: "മലയാളം", flag: "🇮🇳" },
  { code: "pa", name: "ਪੰਜਾਬੀ", flag: "🇮🇳" },
  { code: "or", name: "ଓଡ଼ିଆ", flag: "🇮🇳" },
  { code: "as", name: "অসমীয়া", flag: "🇮🇳" },
];

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState("en");
  const [translations, setTranslations] = useState({});

  const loadTranslations = async (langCode) => {
    try {
      const module = await import(`../locales/${langCode}.json`);
      setTranslations(module.default);
    } catch (error) {
      console.error("Translation file not found for", langCode);
      // fallback to English
      const enModule = await import(`../locales/en.json`);
      setTranslations(enModule.default);
    }
  };

  const changeLanguage = (langCode) => {
    setCurrentLanguage(langCode);
    loadTranslations(langCode);
  };

  // Load initial translations
  React.useEffect(() => {
    loadTranslations(currentLanguage);
  }, []);

  return (
    <LanguageContext.Provider
      value={{ currentLanguage, changeLanguage, translations, languages }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
 