import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base relativo para funcionar tanto na raiz quanto em subpastas
// (GitHub Pages, Netlify, Vercel etc.)
export default defineConfig({
    plugins: [react()],
    base: "./",
});
