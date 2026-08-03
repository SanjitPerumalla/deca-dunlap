# deca-dunlap

Website for the DECA chapter at Dunlap High School.

Built with Vue 3 + Vite + Vue Router. Live at
https://sanjitperumalla.github.io/deca-dunlap/, auto-deployed on every push to
`main` via `.github/workflows/deploy.yml` (GitHub Pages, official Actions
deploy flow).

## Placeholders to update before launch

- `src/views/JoinView.vue` / `src/views/OfficersView.vue` — advisor is set to Mrs. Woodard, meetings are in her room; still need the room number, meeting day/time, and dues amount once known
- `src/views/OfficersView.vue` — officer names are still `[Bracketed]` placeholders other than the two Co-Presidents (Nethraa Venkatesh, Adwita Sharma) and the advisor
- `src/views/SponsorsView.vue` — sponsorship tier pricing, real sponsor names/logos in place of the 8 placeholder slots
- `src/views/HomeView.vue` — member/event/officer stats in the "Stats" section are placeholder figures
- `dunlapdeca@gmail.com` — placeholder contact email used in the footer, join page, and structured data (`index.html`); confirm or replace

## Assets

The official DECA logo (`src/assets/deca-logo.png`) and a cropped diamond-only
mark (`src/assets/deca-mark.png`, used for the cursor) are imported directly
in components rather than referenced as plain `/photos/...` paths in
`public/` — that matters because this site deploys to a GitHub Pages project
subpath (`/deca-dunlap/`), and plain absolute paths in Vue templates don't
get that subpath prefix automatically, only Vite-processed imports do. If you
add more images, prefer `import img from '@/assets/...'` + `:src="img"` over
`public/` for anything referenced inside a `.vue` file.

## Deploying elsewhere / custom domain

`vite.config.js` sets `base: '/deca-dunlap/'` only in production builds
(local `npm run dev` stays at `/`). If a custom domain is added later (like
`tsa-dunlap`'s `dunlaptsa.org` + `public/CNAME`), switch that back to `'/'`
and update the canonical/og URLs in `index.html`.

## Brand

Uses DECA's official approved colors: blue PMS 287 C (`#00539B`), white, black, and metallic gold PMS 871 C (approximated as `#C9A961`) — per DECA Inc.'s branding guidelines, which disallow red/purple.

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```
