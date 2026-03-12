# React Micro Static Site

This project is a React 19 site built with Vite and prerendered to static HTML.

## Requirements

- Node.js 20+ recommended
- npm

## Install

```sh
npm install
```

No peer dependency workaround is required.

## Scripts

### `npm run dev`

Starts the Vite development server.

### `npm run build`

Builds the client bundle, runs the SSR render pass, and writes prerendered static pages to `dist/client`.

### `npm run preview`

Serves the production build locally through Vite preview.

### `npm test`

Runs the Vitest test suite once and exits.

### `npm run test:watch`

Runs Vitest in watch mode for local development.

## Static Output

The production-ready site is generated in `dist/client`.

Examples of emitted routes:

- `/`
- `/roofing`
- `/roofing/contact-us`
- `/roofing/get-a-quote`
- `/windows`
- `/windows/window`

Deploy the contents of `dist/client` to any static host.

## How It Works

- Vite handles the client build.
- The app renders on the server through `src/entry-server.jsx`.
- `scripts/prerender.mjs` renders the finite route list into HTML files.
- Shared content data is imported from `src/data/output-content.json` and `src/data/output-cid.json`.
- Metadata is managed with `react-helmet-async`.

## Project Notes

- The old Create React App HTML shell has been replaced by `index.html`.
- Route data is resolved at build time instead of being fetched at runtime.
- Public assets still ship from `public/` and are copied through Vite during build.
- The legacy `public/assets/js/micro.js` lightbox code expects valid JSON inside each `.w-json` script block in the gallery markup.
- Deploy the contents of `dist/client` only.
