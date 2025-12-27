import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { HeroUIProvider } from "@heroui/react";
import { ToastProvider } from "@heroui/toast";
import { HashRouter } from "react-router-dom";
import { AuthProvider } from "./Utils/AuthContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HashRouter>
      <AuthProvider>
        <HeroUIProvider>
          <ToastProvider placement="top-center" />
          <App />
        </HeroUIProvider>
      </AuthProvider>
    </HashRouter>
  </StrictMode>
);
