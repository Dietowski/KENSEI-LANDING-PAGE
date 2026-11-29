import { defineConfig } from "vite";
import preact from "@preact/preset-vite";

// base relativo para funcionar tanto na raiz quanto em subpastas
// (GitHub Pages, Netlify, Vercel etc.)
//
// Preact (via preact/compat) substitui o React para reduzir o bundle:
// o código dos componentes continua idêntico, só os imports de
// "react"/"react-dom" são mapeados para o Preact.
export default defineConfig({
    plugins: [preact()],
    base: "./",
    resolve: {
        alias: {
            react: "preact/compat",
            "react-dom/client": "preact/compat/client",
            "react-dom/server": "preact-render-to-string",
            "react-dom": "preact/compat",
        },
    },
    // o build de SSR empacota as dependências junto do entry-server
    ssr: {
        noExternal: true,
    },
});
