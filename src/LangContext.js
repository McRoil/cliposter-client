// src/LangContext.js
import React, { createContext, useContext, useState } from 'react';
import { TRANSLATIONS } from './lang';

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState('en');
  const strings = TRANSLATIONS[lang];
  const dir = strings.dir;

  function toggle() {
    setLang(prev => prev === 'en' ? 'he' : 'en');
  }

  return (
    <LangContext.Provider value={{ lang, toggle, strings, dir }}>
      <div dir={dir} style={{ minHeight: '100vh' }}>
        {children}
      </div>
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
