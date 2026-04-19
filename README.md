# binthere.tech

Promo site, docs, and feedback portal for [binthere](https://github.com/patrickisgreat/binthere) — the iOS inventory app.

Built with [Astro](https://astro.build/) + [Starlight](https://starlight.astro.build/) + [Tailwind CSS](https://tailwindcss.com/).

## Develop

Requires Node 22+ (use `nvm use 22`).

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # static output to dist/
npm run preview      # preview the production build locally
```

## Project layout

```
src/
├── content/docs/           # Starlight content collection (all routes live here)
│   ├── index.mdx           # / — landing page (splash template)
│   ├── faq.md              # /faq/
│   ├── feedback.mdx        # /feedback/ (Tally form + GitHub link)
│   ├── privacy.md          # /privacy/
│   ├── terms.md            # /terms/
│   └── docs/               # /docs/* — feature guides
├── styles/global.css       # Tailwind + Starlight theme overrides
public/
├── screens/                # iOS screenshots (mirrored from the iOS repo)
├── CNAME                   # binthere.tech (for GitHub Pages if we ever fall back)
└── robots.txt
astro.config.mjs            # Starlight sidebar, social, customCss
```

## Deploy

Recommended: **Cloudflare Pages**.

1. Push this repo to GitHub
2. In Cloudflare Pages → Create project → Connect to your GitHub repo
3. Build command: `npm run build`
4. Build output: `dist`
5. Node version env var: `NODE_VERSION = 22`
6. In Cloudflare DNS for `binthere.tech`, add a CNAME `@` → `<your-project>.pages.dev` (flattened by Cloudflare automatically)

Vercel / Netlify work identically — same build command, same output dir.

## Updating content

- Screenshots: re-run the iOS repo's screenshot generator, then `cp binthere/screens/*.png binthere-promo/public/screens/`
- Docs / FAQ: edit the markdown files in `src/content/docs/`
- Sidebar / nav: edit `astro.config.mjs`
- Feedback form: replace `REPLACE_ME` in `src/content/docs/feedback.mdx` with your Tally form ID once you've created one at [tally.so](https://tally.so)

## Things to do before shipping

- [ ] Replace the Tally form ID in `src/content/docs/feedback.mdx`
- [ ] Swap the App Store link in `src/content/docs/index.mdx` for the real URL
- [ ] Add a `logo.svg` in `src/assets/` (and wire it up via `logo` in `astro.config.mjs` if desired)
- [ ] Confirm the App Store Connect support/marketing URLs point to `https://binthere.tech`
