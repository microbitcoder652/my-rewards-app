import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css"; // loads Tailwind (built from tailwind.config.js)
import App from "./App";

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);