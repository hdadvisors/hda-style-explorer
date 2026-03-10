import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./hda-style-explorer";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
