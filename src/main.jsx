import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import MantineApp from "./MantineApp";
import RadixApp from "./RadixApp";

createRoot(document.getElementById("mantine-root")).render(
  <StrictMode>
    <MantineApp />
  </StrictMode>,
);
createRoot(document.getElementById("radix-root")).render(
  <StrictMode>
    <RadixApp />
  </StrictMode>,
);
