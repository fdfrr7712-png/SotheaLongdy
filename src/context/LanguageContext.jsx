import React, { createContext, useContext, useEffect, useState } from 'react';
import { en } from '../locales/en';
import { km } from '../locales/km';

const translations = { en, km };
const STORAGE_KEY = 'portfolio-language';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'km') {
        return saved;
      }
    }
    return 'en';
  });

  useEffect(() => {
    const isKhmer = language === 'km';
    const root = document.documentElement;
    const body = document.body;

    root.lang = isKhmer ? 'km' : 'en';
    root.classList.toggle('lang-km', isKhmer);
    root.classList.toggle('lang-en', !isKhmer);
    body.classList.toggle('lang-km', isKhmer);
    body.classList.toggle('lang-en', !isKhmer);

    localStorage.setItem(STORAGE_KEY, language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'km' : 'en'));
  };

  const t = translations[language] || en;

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, toggleLanguage, t }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
