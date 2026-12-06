import { createContext } from "react";

export type Language = "en" | "az" | "tr" | "ru";

type LanguageValue = {
  language: Language;
  setLanguage: (language: Language) => void;
};

export const LanguageContext = createContext<LanguageValue | null>(null);