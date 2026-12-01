# ShipYard

A small TypeScript and Next.js product catalog for considered outdoor gear. The home page maps typed product data into reusable cards; each product has a statically generated detail route.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Select a product card to open its detail page. Unknown product ids show the catalog's not-found page.

## Build

```bash
npm run build
npm start
```

## Project structure

- `app/data/products.ts` — typed catalog and `getProduct` lookup.
- `app/components/ProductCard.tsx` — reusable linked product card.
- `app/page.tsx` — responsive collection grid.
- `app/products/[id]/page.tsx` — dynamic product detail route and static params.
- `public/products/` — locally stored WebP product photos.
- `app/not-found.tsx` — friendly missing-product page.

Image sources and photo credits are listed in [IMAGE_SOURCES.md](IMAGE_SOURCES.md).
