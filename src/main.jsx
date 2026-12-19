import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "./app/providers/ThemeProvider.jsx";
import "./styles/global.css";
import "./style.css";
import App from "./App.jsx";

createRoot(document.getElementById("app")).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>
);
