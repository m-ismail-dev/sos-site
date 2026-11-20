import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Toaster } from "react-hot-toast";
import { BrowserRouter, Route, Routes } from "react-router";
import AppLayout from "./components/AppLayout.jsx";
import Catogries from "./pages/Catogries.jsx";
import Instructions from "./pages/Instructions.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" index element={<App />} />
          <Route path="/catogries" element={<Catogries />} />
          <Route path="/instructions" element={<Instructions />} />
        </Route>
      </Routes>
      <Toaster />
    </BrowserRouter>
  </StrictMode>,
);
