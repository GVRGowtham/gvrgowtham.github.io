# Venkat Raman — `vg.life.apps`

Personal digital home and indie app workshop for **Venkat Raman** (`vg.life.apps`), built with **Astro + TypeScript** and deployed to **GitHub Pages** at `https://gvrgowtham.github.io`.

## Easy Content Updates

All copy, links, app listings, and anime shelf items live in clean TypeScript data files:

- `src/data/site.ts` — Bio, career chapters, leadership traits, hobbies, contact links, and optional `googlePlayDevUrl` (paste your Google Play Developer Page URL here once your first app launches in Production).
- `src/data/now.ts` — Your living "On My Desk Right Now" Bento card and personal motto.
- `src/data/apps.ts` — Human sparks, stories, features, architecture notes, screenshots, and links for **Bloom & Bump**, **Wanderer's Ledger**, and **SecuroPass**.
- `src/data/anime.ts` — All-time favorite anime, quotes, character art, and Currently Watching list.

## Local Development

```bash
npm install
npm run dev
npm run build
```

## Deployment

Pushing to `main` automatically builds and deploys the static site via `.github/workflows/deploy.yml` to GitHub Pages.
