import { createContext, useContext, useEffect, useState } from "react";

const LanguageContext = createContext({ lang: "ar", setLang: () => {} });

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("ar");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("pq_lang");
      if (stored === "fr" || stored === "ar") setLangState(stored);
    } catch {
      // storage unavailable
    }
  }, []);

  const setLang = (next) => {
    setLangState(next);
    try {
      window.localStorage.setItem("pq_lang", next);
    } catch {
      // storage unavailable
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}

export function dirProps(lang) {
  return lang === "fr"
    ? { dir: "ltr", className: "font-body lang-ltr" }
    : { dir: "rtl", className: "font-body" };
}

const CATEGORY_LABELS = {
  "Parfums Homme": { ar: "عطور رجالية", fr: "Parfums Homme" },
  "Parfums Femme": { ar: "عطور نسائية", fr: "Parfums Femme" },
  "Parfums Unisex": { ar: "عطور للجنسين", fr: "Parfums Mixtes" },
};

export function categoryLabel(name, lang = "ar") {
  if (!name) return "";
  const found = CATEGORY_LABELS[name];
  return found ? found[lang] || name : name;
}