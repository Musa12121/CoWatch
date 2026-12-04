import { createContext } from "react";

type ThemeValue = {
    isDark: boolean;
    setIsDark: (value: boolean) => void;
};

export const ThemeContext = createContext<ThemeValue | null>(null);