# Portfolio — Herman Geku

Site vitrine de **Herman Geku**, développeur Full-Stack (React, Next.js, Node.js).
Mono-page statique en **TypeScript + Vite + Tailwind CSS**, sans framework JS — bundle ~7,5 ko gzip.

🌐 **En ligne** : https://hermangeku.github.io/

## Fonctionnalités

- Landing page unique : hero, à propos, expérience, portfolio, compétences, contact
- Bilingue **FR / EN** (persisté en `localStorage`)
- Thème **clair / sombre** avec détection `prefers-color-scheme`
- Navigation sticky avec ancres, design responsive
- CV téléchargeable (`public/cv-herman-geku.pdf`, généré depuis `cv/index.html`)

## Stack

| Outil | Rôle |
|---|---|
| [Vite](https://vite.dev/) | Bundler / dev server |
| TypeScript | Typage (sans framework) |
| Tailwind CSS v4 | Styles utilitaires + variables CSS (thème) |

## Structure

```
├── index.html          # Entry HTML (meta SEO, polices, init thème)
├── src/
│   ├── main.ts         # Rendu de la page, thème, i18n, événements
│   ├── i18n.ts         # Traductions FR/EN, expérience, soft skills
│   ├── data.ts         # Projets du portfolio
│   └── index.css       # Variables de thème + Tailwind
├── public/             # Assets statiques (images, CV, favicon, sitemap)
├── cv/index.html       # Source du CV (génère public/cv-herman-geku.pdf)
└── .github/workflows/
    ├── pages.yml       # Build + déploiement GitHub Pages
    └── main.yml        # CI : build de validation
```

## Développement

```bash
npm install      # installer les dépendances
npm run dev      # serveur de dev (http://localhost:5173)
npm run build    # typecheck + build de production → dist/
npm run preview  # prévisualiser le build
```

## Déploiement

GitHub Pages via [Actions](https://github.com/hermangeku/hermangeku.github.io/actions) :
chaque `push` sur `main` déclenche `pages.yml` (`npm run build:pages` → `vite build`) puis
le déploiement sur https://hermangeku.github.io/.

## Régénérer le CV

Le PDF est produit depuis `cv/index.html` avec Chrome headless :

```bash
google-chrome --headless --disable-gpu --no-sandbox \
  --print-to-pdf="public/cv-herman-geku.pdf" --no-pdf-header-footer \
  "file://$(pwd)/cv/index.html"
```
