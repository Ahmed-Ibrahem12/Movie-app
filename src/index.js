import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import "bootstrap/dist/css/bootstrap.min.css";
// import "bootstrap/dist/css/bootstrap.rtl.min.css";

import "bootstrap/dist/js/bootstrap.bundle.min";
import { BrowserRouter } from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css";
import LanguageProvider from "./context/LanguageContext";
import { AuthProvider } from "./context/AuthContext";
import { FavProvider } from "./context/FavContext";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <LanguageProvider>
    <BrowserRouter>
      <AuthProvider>
        <FavProvider>
          <App />
        </FavProvider>
      </AuthProvider>
    </BrowserRouter>
  </LanguageProvider>
);
