import React, { createContext, useContext, useState, useEffect } from "react";
import translations from "../translations.json";
import { getItemWithExpiry, setItemWithExpiry } from "../utils/storage";

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("tr");

  useEffect(() => {
    const loadLanguage = async () => {
      const savedLanguage = await getItemWithExpiry("language");
      if (savedLanguage) {
        setLanguage(savedLanguage);
      }
    };
    loadLanguage();
  }, []);

  const changeLanguage = async (newLang) => {
    setLanguage(newLang);
    await setItemWithExpiry("language", newLang, 999);
  };

  // Basit bir çeviri fonksiyonu
  const t = (key) => translations[language]?.[key] || key;

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage: changeLanguage, t }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
