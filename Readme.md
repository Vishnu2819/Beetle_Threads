# Beetle Threads

A streetwear storefront built with Next.js 14 (App Router), TypeScript, Tailwind CSS and Zustand.

**Live demo:** https://vishnu2819.github.io/Beetle_Threads/

> This is a portfolio demo. The checkout validates input and simulates payment, but it doesn't charge anything or ship orders.

## Features

- **Catalog:** home page with featured products, and a shop page with category and tag filters plus sorting, all stored in the URL so filtered views can be shared.
- **Product pages:** statically generated for every product, with an image gallery, size selection, related products and per-product metadata.
- **Cart:** a slide-out drawer and a full cart page with quantity controls. The cart is saved to `localStorage`, and the UI waits until the page has hydrated so the server-rendered HTML matches what the client draws.
- **Checkout:** contact, address, delivery method (free standard shipping over $100, or express) and payment, with field-level validation (Luhn check on the card number, expiry date check), 8% tax, and an order confirmation screen.
- **Static export:** `output: "export"` with a configurable `basePath`, deployed to GitHub Pages through GitHub Actions.
- **Accessible:** labelled inputs with `aria-invalid` and linked error messages, the cart drawer closes on Escape, and the layout is responsive from phone to desktop.

## Tech

| Area | Choice |
|---|---|
| Framework | Next.js 14 App Router, static export |
| Language | TypeScript |
| Styling | Tailwind CSS (custom theme: Oswald + Space Grotesk) |
| State | Zustand with the `persist` middleware |
| Product art | Generated SVG illustrations in `public/images` |
| CI/CD | GitHub Actions → GitHub Pages |

## Project structure

```
src/
  app/            routes: home, shop, product/[slug], cart, checkout, about, 404
  components/     layout, home, shop, product and cart UI
  data/           products.json (the catalog)
  lib/            product queries, price/shipping helpers, checkout validation
  store/          Zustand cart store
```

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
```

To preview the GitHub Pages build locally, run `NEXT_PUBLIC_BASE_PATH=/Beetle_Threads npm run build`, then serve the folder that contains `out` renamed to `Beetle_Threads`.

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which lints, builds with `NEXT_PUBLIC_BASE_PATH=/<repo-name>`, and publishes `out/` to GitHub Pages.
