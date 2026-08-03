# deca-dunlap

Website for the DECA chapter at Dunlap High School.

Built with Vue 3 + Vite + Vue Router.

## Placeholders to update before launch

- `src/views/JoinView.vue` — advisor name, meeting day/time/room, dues amount, interest form link
- `src/views/OfficersView.vue` — real officer names and advisor name (all currently `[Bracketed]`)
- `src/views/SponsorsView.vue` — sponsorship tier pricing, real sponsor names/logos in place of the 8 placeholder slots
- `src/views/HomeView.vue` — member/event/officer stats in the "Stats" section are placeholder figures
- `dunlapdeca@gmail.com` — placeholder contact email used in the footer, join page, and structured data (`index.html`) — confirm or replace
- `public/` — no favicon or chapter photos yet; add a real favicon and swap the officer avatar initials for photos if desired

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
