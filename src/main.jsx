import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

const container = document.getElementById("root");

const app = (
    <StrictMode>
        <App />
    </StrictMode>
);

// Em produÃ§Ã£o o HTML jÃ¡ vem prÃ©-renderizado (scripts/prerender.mjs);
// em dev o container estÃ¡ vazio e usamos createRoot.
if (container.hasChildNodes()) {
    hydrateRoot(container, app);
} else {
    createRoot(container).render(app);
}
