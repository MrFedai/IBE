import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router";
import { MotionConfig } from "framer-motion";
import "@fontsource-variable/geist";
// Spiral, Çevik ve Etkinlik 2'nin kurulan sitesi. Alt küme dosyaları (latin-ext-400.css) kullanılmaz: unicode-range taşımaz, "a" ile "b" öteki dosyadan gelir.
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-sans/700.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/600.css";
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
