# Nexa Store — React E-commerce Portfolio

A responsive e-commerce frontend built as a portfolio project for junior React / frontend applications.

## What this project demonstrates

- React component architecture
- React hooks (`useState`, `useEffect`, `useMemo`, `useCallback`)
- REST API integration with loading, error and retry states
- Search, category filtering and sorting
- Responsive mobile-first layout
- Shopping cart state with quantity controls
- `localStorage` persistence
- Tailwind CSS
- Vite development and production build workflow
- Accessible labels and keyboard-friendly controls

## Stack

- React 19
- Vite 8
- Tailwind CSS 4
- DummyJSON Products API

## Run locally

Prerequisite: Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Then open the local URL shown by Vite.

## Production build

```bash
npm run build
npm run preview
```

## REST API

Products are loaded from:

```text
https://dummyjson.com/products?limit=24
```

The API is only used as sample portfolio data. Checkout is intentionally a demo and no payments are processed.

## Suggested GitHub description

> Responsive React e-commerce portfolio with REST API integration, search/filter/sort, persistent cart state, Tailwind CSS and mobile-first UI.

## Next improvements

- Product detail route
- API-backed search and pagination
- Firebase authentication
- Unit/component tests
- Shopify Liquid mini-demo
- Deployment to Vercel or Cloudflare Pages
