import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const distDir = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");
const templatePath = path.join(distDir, "index.html");
const ssrEntry = path.join(ssrDir, "entry-server.js");

// Domínio de produção. Na Vercel a variável já aponta para o domínio estável
// do projeto (inclusive quando um domínio próprio for configurado).
const fallbackSiteUrl = "https://kenseiapp.vercel.app";
const siteUrl = (
    process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : fallbackSiteUrl
).replace(/\/+$/, "");

// 1. Injeta o HTML pré-renderizado
const template = fs.readFileSync(templatePath, "utf8");
const { render } = await import(pathToFileURL(ssrEntry).href);

let html = template.replace('<div id="root"></div>', `<div id="root">${render()}</div>`);

if (html === template) {
    throw new Error('prerender: não encontrou <div id="root"></div> no index.html');
}

// 2. Resolve as URLs absolutas (canonical, Open Graph, JSON-LD)
html = html.replaceAll("__SITE_URL__", siteUrl);

fs.writeFileSync(templatePath, html);

// 3. Gera o sitemap
const lastmod = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url>
        <loc>${siteUrl}/</loc>
        <lastmod>${lastmod}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>1.0</priority>
    </url>
</urlset>
`;
fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemap);

// 4. Aponta o sitemap no robots.txt
const robotsPath = path.join(distDir, "robots.txt");
if (fs.existsSync(robotsPath)) {
    const robots = fs.readFileSync(robotsPath, "utf8").trimEnd();
    if (!robots.includes("Sitemap:")) {
        fs.writeFileSync(robotsPath, `${robots}\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
    }
}

// 5. Limpa o build intermediário de SSR
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log(`prerender: HTML estático gerado (${(html.length / 1024).toFixed(1)} kB)`);
console.log(`prerender: sitemap e canonical apontando para ${siteUrl}`);
