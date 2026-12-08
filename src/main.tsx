import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router";
import { MotionConfig } from "framer-motion";
import "@fontsource/ibm-plex-sans/latin-400.css";
import "@fontsource/ibm-plex-sans/latin-ext-400.css";
import "@fontsource/ibm-plex-sans/latin-500.css";
import "@fontsource/ibm-plex-sans/latin-ext-500.css";
import "@fontsource/ibm-plex-sans/latin-600.css";
import "@fontsource/ibm-plex-sans/latin-ext-600.css";
import "@fontsource/ibm-plex-sans/latin-700.css";
import "@fontsource/ibm-plex-sans/latin-ext-700.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-ext-400.css";
import "@fontsource/ibm-plex-mono/latin-600.css";
import "./index.css";
import { App } from "./App";
import { OlcumSaglayici } from "./olcum/baglam";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HashRouter>
      <MotionConfig reducedMotion="user">
        <OlcumSaglayici>
          <App />
        </OlcumSaglayici>
      </MotionConfig>
    </HashRouter>
  </StrictMode>,
);
