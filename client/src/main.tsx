import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/nunito";
import "@fontsource/dm-serif-text/400.css";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router";
import ThemeProvider from "./context/ThemeProvider.tsx";
import LanguageProvider from "./context/LanguageProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <ThemeProvider>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </ThemeProvider>
  </BrowserRouter>,
);
