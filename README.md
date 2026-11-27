# GoPortals — Astro website

The [goportals.co](https://goportals.co/) homepage rebuilt on our Astro template: same section structure, layout, and interactions as the template, with GoPortals branding, colors, content, logos, and imagery. Built with Astro 7 and TypeScript.

## Run

Requires Node.js 24 or newer.

```sh
npm ci
npm run dev
```

Open **<http://localhost:4321>**. Astro serves the homepage at `/`.

```sh
npm run check    # ESLint, Astro types, production build, interaction tests, asset verification
npm run build    # Static output in dist/
npm run preview  # Serve the production build
```

## Included

A single page: header with dropdown navigation, hero with photo mosaic and scrolling client logos, six service cards, founders section, results carousel, five challenge tabs, three "secret formula" cards, categories, marketplace logos, growth accordion, contact section, AI links, and footer.

Navigation dropdowns support pointer and keyboard input. The mobile menu closes with Escape and returns focus to its button. The challenge selector and desktop tabs share state; arrow keys, Home, and End work on the tabs. Growth answers switch the accompanying image. Motion respects reduced-motion preferences and has a pause control.

Every menu, card, and footer link scrolls to a section on this page. Service links also open the matching challenge tab. "Enquire now" scrolls to the contact section, whose buttons open WhatsApp (with a prefilled consultation message) or email. No link points to other goportals.co pages; the build check enforces this.

## Brand

- Primary: lime `#95c12b` and teal `#055e80`, sampled from the GoPortals logo. Tints of both replace the template's pastel palette (see `:root` in `src/styles/global.css`).
- Typography is unchanged from the template (Kanit and Roboto, served locally).
- Line icons, the puzzle-piece background pattern, and section patterns in `public/sites/goportals/` were drawn for this site to echo the logo mark.
- Photography is free-licensed stock (Pexels and Unsplash) chosen so every image shows marketplace selling: fulfilment, packing orders, delivery, product listing, and shopping in an app. Logos and founder photos are GoPortals' own. Sources, photo pages, and licenses are listed in `docs/research/goportals/assets.json`.
- The growth accordion shows three marketplace dashboards (brand audit, ads and organic growth, pricing and promotions) drawn as inline SVG in `src/components/sites/goportals/GrowthDashboard.astro`. Their figures are illustrative and labelled "Sample data".

## GEO and SEO

- `public/llms.txt` gives AI assistants a concise, linked summary of GoPortals (services, approach, results, marketplaces, contact), following the llmstxt.org format.
- The page head carries Organization/ProfessionalService and WebSite JSON-LD, built from `src/data/goportals.ts`, plus a canonical URL and Open Graph tags.
- `public/robots.txt` allows all crawlers and names the major AI crawlers explicitly; `public/sitemap.xml` lists the page. The site URL is set in `astro.config.mjs`.
- `npm run check` fails if any of these files is missing or the structured data is invalid.

## Content to review

- **Results carousel:** goportals.co has no published client testimonials, so these cards show the team's own promise and the results from the live homepage counters (₹100 Cr+ GMV, 135+ brands onboarded, 108+ satisfied clients, 1k+ helped online). To add real client quotes, edit `testimonials` in `src/data/goportals.ts`.
- **Copy:** text comes from goportals.co pages and was lightly edited for grammar and to fit the template's sections.

## Files

- `src/pages/index.astro` — homepage composition
- `src/components/sites/goportals/` — editable page sections and shared UI
- `src/data/goportals.ts` — all copy, links, and image references
- `src/styles/global.css` — brand palette, typography, layout, breakpoints, and motion
- `src/scripts/interactions.ts` — navigation, tabs, accordion, pause control
- `public/sites/goportals/` — fonts, GoPortals logos and imagery, icons, and patterns
- `docs/research/goportals/` — content brief, media provenance, verification notes

`npm run assets:refresh` retrieves missing media and verifies cached files. To re-download a specific asset, remove its local file first. Sources are recorded in `scripts/goportals-asset-sources.json` and the generated manifest `docs/research/goportals/assets.json`, with hashes and MIME verification.

## Docker

```sh
docker compose up app --build  # Production: http://localhost:3000
docker compose up dev --build  # Development: http://localhost:3001
```

The original template is [JCodesMore/ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template). Its MIT license remains in `LICENSE`.
