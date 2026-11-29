# KENSEI — Site oficial

Landing page do **KENSEI**, o app para academias de artes marciais da VM FIGHT.

O site apresenta a proposta do produto, mostra como o app funciona para alunos e professores e exibe os recursos principais (XP, faixas, ranking, feed, convites por QR code e turmas). O botão de download é **fictício por enquanto**: ele abre um aviso de "em breve".

> Repositório separado do app mobile (`VMFIGHT-FRONTEND`) e da API (`VMFIGHT-BACKEND`).

## Stack

- **Preact** com JSX (API do React, via `preact/compat` — bundle ~5x menor)
- **Vite 8**
- CSS puro, sem framework
- Fontes self-hosted em `public/fonts/`, com preload no `index.html`: **Anton** (títulos) e **Barlow** (texto)

A identidade visual e todo o conteúdo foram migrados do site estático original, mantendo o mesmo layout, cores, animações e responsividade.

## Requisitos

- Node.js `^20.19.0` ou `>=22.12.0`

## Rodando localmente

```bash
npm install
npm run dev
```

O Vite exibe o endereço local (normalmente `http://localhost:5173`).

## Build de produção

```bash
npm run build
npm run preview
```

O build é gerado em `dist/`. O `vite.config.js` usa `base: "./"`, então os arquivos funcionam tanto na raiz de um domínio quanto em subpastas (por exemplo, um repositório no GitHub Pages).

O build também faz **pré-renderização (SSG)**: `src/entry-server.jsx` renderiza o app com `preact-render-to-string` (mapeado a partir de `react-dom/server`) e `scripts/prerender.mjs` injeta o HTML dentro de `#root`. No navegador, `src/main.jsx` hidrata esse HTML (`hydrateRoot`) em vez de criar a página do zero. Isso melhora FCP/LCP e SEO, pois o conteúdo aparece antes do JS carregar.

## SEO

O `scripts/prerender.mjs` também gera o `sitemap.xml`, adiciona a linha `Sitemap:` no `robots.txt` e resolve as URLs absolutas de `canonical`, Open Graph e JSON-LD (`__SITE_URL__` no `index.html`).

- Na Vercel, a URL vem de `VERCEL_PROJECT_PRODUCTION_URL` (domínio estável de produção, inclusive com domínio próprio).
- Fora da Vercel, usa o fallback `https://kenseiapp.vercel.app` (constante no script).

O `public/og-image.png` é gerado a partir de `scripts/og-card.html` (1200×630). Para regerar após mudar o design, tire um screenshot do HTML com o Chrome:

```bash
chrome --headless=new --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1200,630 --screenshot=public/og-image.png scripts/og-card.html
```

Verificação do Google Search Console: a meta `google-site-verification` está no `index.html`.

## Estrutura

```
VMFIGHT-SITE/
├── index.html                # entry do Vite (meta tags, fontes e #root)
├── vite.config.js            # Preact + base relativo
├── vercel.json               # cache dos assets e cabeçalhos de segurança
├── package.json
├── scripts/
│   ├── prerender.mjs         # injeta HTML pré-renderizado, sitemap e canonical
│   └── og-card.html          # fonte do og-image.png (1200×630)
├── public/
│   ├── favicon.svg
│   ├── og-image.png          # imagem de compartilhamento (Open Graph/Twitter)
│   ├── fonts/                # Anton e Barlow (woff2, preload no index.html)
│   ├── robots.txt
│   └── .nojekyll             # evita processamento do Jekyll no GitHub Pages
└── src/
    ├── main.jsx              # bootstrap (hidratação do HTML pré-renderizado)
    ├── entry-server.jsx      # renderização estática usada apenas no build
    ├── App.jsx               # estados globais, menu, dialog e reveal on scroll
    ├── styles.css            # identidade visual e responsividade
    ├── assets/
    │   └── logo.svg          # marca KENSEI (capelo)
    ├── data/
    │   └── faixas.js         # cores e sequência de faixas por modalidade
    └── components/
        ├── Header.jsx
        ├── Hero.jsx
        ├── PhoneMockup.jsx   # mockup interativo (Feed/Horários/Ranking)
        ├── Ticker.jsx
        ├── Proposta.jsx
        ├── ComoFunciona.jsx
        ├── Recursos.jsx
        ├── Faixas.jsx
        ├── Academias.jsx
        ├── Faq.jsx
        ├── Download.jsx
        ├── Footer.jsx
        ├── DownloadDialog.jsx
        ├── Brand.jsx
        └── icons.jsx
```

## Interações

- **Mockup do app**: abas Feed, Horários e Ranking com navegação por teclado (setas).
- **Faixas**: troca de modalidade e renderização das cores/sequências a partir de `src/data/faixas.js`.
- **FAQ**: accordion controlado pelo React.
- **Menu mobile**: abre em tela cheia, trava o scroll e fecha ao clicar em um link, pressionar `Esc` ou redimensionar para desktop.
- **Download fictício**: todos os botões abrem o `<dialog>` "Ainda não. Mas quase.".
- **Reveal on scroll**: `IntersectionObserver` aplicado aos elementos com a classe `.reveal`.

## Identidade visual

As cores e a tipografia seguem o app mobile (`VMFIGHT-FRONTEND/src/global/themes.ts`):

| Token | Cor | Uso |
|---|---|---|
| `--bg` | `#121212` | fundo principal |
| `--surface` | `#1B1B1B` | cards e superfícies |
| `--surface-2` | `#2A2A2A` | elementos internos |
| `--white` | `#FFFFFF` | texto principal |
| `--red` | `#C3110C` | destaque e CTAs |
| `--muted` | `#8B8B8B` | texto secundário |
| `--light-gray` | `#BCBCBC` | texto de apoio |

Tipografia: **Anton** (títulos em caixa alta) e **Barlow** (corpo). As faixas de modalidade usam as mesmas cores de `src/constants/faixas.ts` do app.

## Ativando o download real

Hoje os botões com a classe `js-download` chamam `openDialog` via prop `onDownload`. Para ativar o download de verdade, troque os botões dos componentes por links para as lojas:

```jsx
<a
    className="btn btn-primary"
    href="https://play.google.com/store/apps/details?id=..."
    target="_blank"
    rel="noopener noreferrer"
>
    Baixar o app
</a>
```

E remova os selos "em breve" dos textos.

## Deploy

Como o build é estático, é compatível com qualquer hospedagem:

- **Netlify / Vercel / Cloudflare Pages**: build `npm run build`, diretório de publicação `dist`.
- **GitHub Pages**: publique o conteúdo de `dist` (via GitHub Actions ou branch `gh-pages`). O `.nojekyll` já está em `public/` e o `base` relativo evita problemas com subpastas.

## Repositório

Repositório Git na branch `main`. Para conectar a um repositório remoto:

```bash
git remote add origin https://github.com/SEU-USUARIO/VMFIGHT-SITE.git
git push -u origin main
```
