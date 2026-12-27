import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { keepOffline } from "./offline";
import "./styles/fonts.css";
import "./styles/theme.css";
import "./styles/home.css";

/* A page left open across a deploy asks for files that are gone. Load the new
   version instead - once, so a file that is really missing cannot loop. */
window.addEventListener("vite:preloadError", (e) => {
  if (!navigator.onLine) return;
  const KEY = "hl-reloaded";
  try {
    if (Date.now() - Number(sessionStorage.getItem(KEY) ?? 0) < 20000) return;
    sessionStorage.setItem(KEY, String(Date.now()));
  } catch {
    return;
  }
  e.preventDefault();
  window.location.reload();
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

keepOffline();
