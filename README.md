# ShipYard

A responsive outdoor gear catalog built with Next.js and TypeScript.

**Live site:** https://aswinkanigalpula112-netizen.github.io/shipyard/

## Lighthouse

**Mobile Performance: 100/100** on the production static export, audited at the `/shipyard/` route. The run reported LCP **1.1 s** and CLS **0.00**. Lighthouse listed no Opportunities with estimated savings; its top Insights item was render-blocking requests (estimated savings **70 ms**). The catalog uses CSS-rendered product art and the system font stack, so there were no content images or custom fonts to optimize.

## Run locally

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Click a product card to open its detail page. Unknown product ids show the not-found page.

## Build and deploy

```bash
npm run build
```

The production build writes the static site to `out/`. GitHub Actions publishes that folder to GitHub Pages. Production uses the `/shipyard` base path; the development server uses the root path.

## Project structure

- `app/data/products.ts` — typed catalog and `getProduct` lookup.
- `app/components/ProductCard.tsx` — reusable linked product card.
- `app/page.tsx` — responsive collection grid.
- `app/products/[id]/page.tsx` — statically generated product detail pages.
- `app/loading.tsx` — route loading placeholder.
- `app/error.tsx` — friendly error boundary with retry.
- `app/not-found.tsx` — missing-product page.
- `.github/workflows/deploy.yml` — GitHub Pages build and deployment.
