// import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  // <StrictMode>
    <div className="min-h-screen w-svw bg-neutral-800 text-white m-auto">
      <App />
    </div>
  // </StrictMode>
);
