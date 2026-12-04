import { useEffect, useState, type ReactNode } from "react";
import { ThemeContext } from "./ThemeContext";


export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(localStorage.getItem("theme") === "dark");

  useEffect(() => {
    document.querySelector("html")!.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  return (
    <ThemeContext.Provider value={{ isDark, setIsDark }}>
      {children}
    </ThemeContext.Provider>
  );
}