import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const distDir = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");
const templatePath = path.join(distDir, "index.html");
const ssrEntry = path.join(ssrDir, "entry-server.js");

const template = fs.readFileSync(templatePath, "utf8");
const { render } = await import(pathToFileURL(ssrEntry).href);

const html = template.replace('<div id="root"></div>', `<div id="root">${render()}</div>`);

if (html === template) {
    throw new Error('prerender: não encontrou <div id="root"></div> no index.html');
}

fs.writeFileSync(templatePath, html);
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log(`prerender: HTML estático gerado (${(html.length / 1024).toFixed(1)} kB)`);
