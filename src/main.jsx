import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { HyraProvider } from "./context/HyraContext";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <HyraProvider>
      <BrowserRouter><App /></BrowserRouter>
    </HyraProvider>
  </React.StrictMode>
);