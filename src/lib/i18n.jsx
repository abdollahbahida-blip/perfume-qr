import { createContext, useContext, useEffect, useState } from "react";

const LanguageContext = createContext({ lang: "ar", setLang: () => {} });

// Moroccan Darija is the default for every visitor. The key changed on purpose so
// a previously stored French preference never overrides the default again.
const STORAGE_KEY = "pq_lang_v2";

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("ar");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "fr" || stored === "ar") setLangState(stored);
    } catch {
      // storage unavailable
    }
  }, []);

  const setLang = (next) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // storage unavailable
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>
  );
}

// Pins a subtree to one language. The sales site uses it so every page is Darija,
// whatever the visitor picked in the storefront.
export function LanguageScope({ lang = "ar", children }) {
  return (
    <LanguageContext.Provider value={{ lang, setLang: () => {} }}>
      {children}
    </LanguageContext.Provider>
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
  "Parfums Mixte": { ar: "عطور للجنسين", fr: "Parfums Mixte" },
};

export function categoryLabel(name, lang = "ar") {
  if (!name) return "";
  const found = CATEGORY_LABELS[name];
  return found ? found[lang] || name : name;
}