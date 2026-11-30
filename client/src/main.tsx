import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router";

import '@fontsource-variable/instrument-sans'
import '@fontsource-variable/nunito'
import '@fontsource/dm-serif-text/400.css'

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
