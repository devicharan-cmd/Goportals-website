# GoPortals Astro website

This workspace uses **Astro 7** with static output. Use Astro conventions; there is no active Next.js app and no backend/API/database. The public website is a multi-page GoPortals redesign based on the 2026 company profile and the existing GoPortals website.

## Commands

- `npm run dev` — development server on port 4321
- `npm run build` — static production output in `dist/`
- `npm run preview` — serve that output
- `npm run lint` — ESLint for Astro, TypeScript, and scripts
- `npm run typecheck` — Astro/TypeScript diagnostics
- `npm run check` — lint, types, build, built-page interaction tests, and local-asset verification
- `npm run assets:refresh` — fetch missing GoPortals media; cached assets are reused

## Structure

- `src/pages/` — Astro routes (`/`, `/about/`, `/services/`, seven service pages, `/sale/`, `/blog/`, `/ugc/`, `/contact/`)
- `src/layouts/` — shared document shell
- `src/components/sites/goportals/` — page sections and shared UI
- `src/data/website.ts` — current multi-page content and verified company facts
- `src/data/goportals.ts` — retained legacy single-page content; do not use for new copy or current metrics
- `src/styles/global.css` and `src/styles/redesign.css` — shared visual system and GoPortals design layer
- `src/scripts/interactions.ts` — DOM enhancements
- `public/sites/goportals/` — GoPortals logos and founder photos (from goportals.co), Unsplash photos, authored icons/patterns, fonts
- `docs/research/goportals/` — content brief, asset manifest, verification notes

## Conventions

Use strict TypeScript without `any`, two-space indentation, semantic HTML, and accessible native controls. Keep JavaScript limited to the controls that need it. Support mobile, keyboard operation, and reduced motion.

Keep the existing Astro stack and dependencies. The brand theme uses warm off-white `#f5f6ef`, deep teal `#103849`, lime `#96c32c`, and blue `#176781`, based on the company profile and logo. Logos and founder photos in `public/sites/goportals/` are local assets. Photography must show marketplace selling (fulfilment, packing, delivery, listings or app shopping), not generic office/retail scenes. Dashboard illustrations must be labelled as sample data. Do not invent client testimonials, client metrics, service offerings, team biographies or marketplace coverage.

The site is multi-page. Keep the current public routes and add no thin/fake service pages. Internal navigation should use local routes. The contact form is frontend-only, must not transmit/store entries, and must clearly say so. The verified 2026 profile replaces older homepage metrics. The live site contains conflicting postal codes; omit the street address until GoPortals confirms it. Keep `public/llms.txt`, `public/robots.txt`, `public/sitemap.xml`, and JSON-LD in `src/layouts/BaseLayout.astro` aligned with `src/data/website.ts`.

The portable cloning workflow remains at `.agents/skills/clone-website/`. Its inspection and comparison instructions apply; adapt its default route examples to Astro's `src/pages/` conventions. Update that canonical workflow rather than duplicating it into `.claude/commands/clone-website.md`.

Keep `public/llms.txt`, `public/robots.txt`, `public/sitemap.xml`, and the JSON-LD in `src/layouts/BaseLayout.astro` in sync with `src/data/goportals.ts` when services, results, or contact details change.

Headless Chrome is available locally (`/Applications/Google Chrome.app`). Note its ~500px minimum window width: emulate narrower viewports through the DevTools protocol (`Emulation.setDeviceMetricsOverride`) rather than `--window-size`.
