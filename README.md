# KENSEI — Site oficial

Landing page estática do **KENSEI**, o app para academias de artes marciais da VM FIGHT.

O site apresenta a proposta do produto, mostra como o app funciona para alunos e professores e exibe os recursos principais (XP, faixas, ranking, feed, convites por QR code e turmas). O botão de download é **fictício por enquanto**: ele abre um aviso de "em breve".

> Repositório separado do app mobile (`VMFIGHT-FRONTEND`) e da API (`VMFIGHT-BACKEND`).

## Stack

- HTML5
- CSS3 (sem frameworks)
- JavaScript puro (sem dependências)
- Google Fonts: **Anton** (títulos) e **Barlow** (texto)

Não precisa de build nem de `npm install`. Basta abrir o `index.html` ou servir a pasta.

## Estrutura

```
VMFIGHT-SITE/
├── index.html          # página completa
├── styles.css          # identidade visual e responsividade
├── script.js           # menu, abas do mockup, faixas e dialog de download
├── assets/
│   ├── logo.svg        # marca KENSEI (capelo)
│   └── favicon.svg
├── .nojekyll           # evita processamento do Jekyll no GitHub Pages
└── README.md
```

## Rodando localmente

Opção 1 — abrir direto:

```bash
# Windows
start index.html
```

Opção 2 — servidor local (recomendado para testar como em produção):

```bash
npx serve .
# ou
python -m http.server 8080
```

Depois acesse `http://localhost:3000` (npx serve) ou `http://localhost:8080` (Python).

## Deploy

Como é um site estático, pode ser publicado em qualquer serviço de hospedagem:

- **GitHub Pages**: Settings → Pages → Deploy from a branch → `main` / `/ (root)`.
- **Netlify / Vercel / Cloudflare Pages**: publique a raiz do repositório, sem comando de build.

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

Tipografia: **Anton** (títulos em caixa alta) e **Barlow** (corpo). As faixas de modalidade usam as mesmas cores de `src/constants/faixas.ts`.

## Botão de download

Todos os botões com a classe `js-download` abrem o `dialog` de aviso de lançamento. Para ativar o download real no futuro, troque os `<button class="js-download">` por links para as lojas:

```html
<a class="btn btn-primary" href="https://play.google.com/store/apps/details?id=..." target="_blank" rel="noopener">
    Baixar o app
</a>
```

E remova os selos "em breve" do texto.

## Repositório

Repositório Git inicializado localmente na branch `main`. Para publicar no GitHub:

```bash
git remote add origin https://github.com/SEU-USUARIO/VMFIGHT-SITE.git
git push -u origin main
```
