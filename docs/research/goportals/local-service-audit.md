# Local service audit · 25 December 2026

## Scope and evidence

The pasted design brief and its marketplace addendum govern this review. The
2026 profile was checked on PDF pages 7, 8 and 12, with case details on pages
4–6. There are seven core services. Quick commerce is a category. No release
or push was performed.

Status meanings: **Done** means the stated item is implemented and checked.
**Partial** means implementation exists with a remaining acceptance gap.
**Blocked** means evidence or access is unavailable.

The local build and browser audit are separate checks. The browser audit uses
Chrome DevTools Protocol against a loopback server serving `dist/`. It checks
each of the 25 affected routes at 320, 375, 768, 1024 and 1440 CSS pixels.
Screenshots and raw results are local under `artifacts/browser-qa/` and ignored
by Git. The script is `scripts/browser-audit.mjs`. It requires local Chrome.
It checks rendered H1, description, canonical, document width and form count.
The script also records early lab paint, layout shift and long-task estimates.
Separate Lighthouse runs against the local development server on /onboarding/
recorded mobile LCP 2.47 s, CLS 0, TBT 495 ms and performance score 82.
Desktop recorded LCP 0.61 s, CLS 0, TBT 7.5 ms and score 99. These are single
lab runs, not field measurements or a before/after comparison. Raw reports are
ignored by Git. An exact pre-change working-tree baseline and field INP remain unavailable.

For a controlled historical comparison, the committed Git revision `4d806aa`
was archived and built separately. Both static builds were served over loopback
with the same server and measured sequentially using mobile Lighthouse on
/onboarding/. Historical HEAD recorded score 87, LCP 2.192 s, CLS 0 and
TBT 382 ms. The current build recorded score 86, LCP 2.102 s, CLS 0 and
TBT 438 ms. HEAD predates other uncommitted work, so this does not isolate
the latest change. Single runs vary and do not establish a performance gain.
The comparison server is `scripts/serve-benchmark.mjs`. Field INP requires
real-user data. No field measurement was available.

## Original ten pages

All seven service pages retain the existing hero in
`src/components/sites/goportals/ServicePage.astro`. Channel heroes remain in
`src/pages/services/[marketplace].astro`. Below-hero content uses
`ServiceStory.astro`, `ChannelEditorial.astro`, `serviceStories.ts`,
`serviceEditorial.ts` and `service-stories.css`.

| Route | Status | Implemented below the hero | Remaining gap |
| --- | --- | --- | --- |
| /onboarding/ | Partial | Readiness rows, document panel, launch journey, Rekha case, FAQs, related links | Hero proof tiles remain cramped on narrow screens and include an absolute brand-lock claim. Hero is frozen for separate review. Staggering and document panel need final visual approval. |
| /services/listing/ | Implemented | Illustrated shirt record with numbered annotations, quality panel, before/after, edit journey, Wakeup case and FAQs | Illustration is an authored example, not a real product photograph. |
| /services/account-management/ | Partial | Scope rows, daily/weekly/monthly cadence, illustrative report, marketplace links, Rekha case | Operating loop and report are largely textual; issue panels need a clearer visual comparison. |
| /services/ads-scaling/ | Implemented | Graphical discovery-to-purchase funnel, test loop, metric disclosure, Troovy case and FAQ | Confirm specific ad formats when agreeing scope. |
| /services/custom-on-demand/ | Partial | Task tiles, brief, sign-off journey, boundary checks and FAQs | Quote and acceptance flow needs a more distinct connector layout. General profile case is context only, not proof of a specific task. |
| /services/consultation/ | Implemented | Decision questions, labelled decision framework, roadmap and FAQs | General profile case is context only. |
| /services/training/ | Implemented | Role tracks, assess/practise/review path, role-level practice modules and FAQs | General profile case is context only. |
| /services/amazon-account-management/ | Partial | Operating map, catalogue, health, orders and ads, existing scope/process/FAQ, CTA | Map connections and dedicated reporting example remain limited. International store comparison is on Amazon Global. |
| /services/flipkart-account-management/ | Partial | Everyday work and before/during/after event track, existing scope/process/FAQ, CTA | Event readiness is a conceptual example. Stronger event reporting treatment remains desirable. |
| /services/quick-commerce-management/ | Partial | Location/assortment/availability cycle, escalation, existing scope/process/FAQ and named platform links | Cycle is represented by labelled stages. A richer location-by-SKU example and escalation strip remain. |

The existing floating WhatsApp control is placed in document flow on affected
pages so it cannot cover the form or body. The header, footer and form
destinations were retained. The hero text and styling were deliberately
preserved. Several hero claims (including 100% approval-related language)
require separate review because the brief freezes heroes.

## Platform addendum

New routes follow `/services/{slug}-account-management/`. The exact slugs,
metadata, challenge, inputs, deliverables, process and FAQs are in
`platformGuides.ts`, `platformDepth.ts`, `platformEditorial.ts` and
`platformProcesses.ts`. References are in `platformSources.ts`. The page and
diagram components are `PlatformGuidePage.astro` and `PlatformDiagram.astro`.
The platform diagrams now use `PlatformVisual.astro` and
`platform-visuals.css` for individual maps, sheets, timelines, lanes and
comparisons. Desktop pages pair selected sections in a 12-column grid.
They are illustrations of proposed work, not platform dashboards.
See [platform search research](platform-search-research.md) and
[platform evidence notes](platform-evidence-notes.md) for source limitations.

The subsequent local revision adds platform-specific hypothetical records in
`platformExamples.ts`, a configurable section sequence in `PlatformSection.astro`,
and responsive section treatments in `platform-compositions.css`. Each platform
has its own ordering and worked records. The service bodies now include dedicated
examples in `ServiceExhibit.astro` and differentiated section ordering in
`service-compositions.css`. The three channel pages include worked records in
`ChannelEditorial.astro` and distinct sequencing in `channel-compositions.css`.
Examples are explicitly illustrative and do not establish client outcomes.

| Platform / slug | Status | Scope and evidence | Remaining gap |
| --- | --- | --- | --- |
| Amazon India, existing | Partial | Existing channel page plus operating map; Amazon India and Global routes | More detailed connected reporting example |
| Flipkart, existing | Partial | Existing channel page plus event track | More event-specific worked example |
| Myntra / myntra | Partial | Style, colour, size mapping; partner portal | Confirm category-specific access and evidence |
| Nykaa / nykaa | Partial | Beauty asset sheet, claims review; seller terms | Confirm current category-specific asset rules |
| Tira / tira | Partial | Brand-readiness path; official company overview | Public seller onboarding route and exact service access unverified |
| AJIO / ajio | Partial | Assortment and dispatch sequence; AJIO Commerce portal | Confirm account-specific commercial terms |
| JioMart / jiomart | Partial | SKU-to-stock lanes; seller registration FAQ | Confirm current fulfilment arrangement |
| Blinkit / blinkit | Partial | Location and stock review; Seller Hub | Confirm account-specific coverage and access |
| Zepto / zepto | Partial | Replenishment exception board; brands portal | Confirm responsibilities and available reporting |
| Swiggy Instamart / instamart | Partial | Assortment handoff; official partner page | Confirm category and location scope |
| Flipkart Minutes / flipkart-minutes | Partial | Event checklist; official programme overview | Seller-specific entry and event workflow unverified |
| Amazon Now / amazon-now | Partial | Eligibility and escalation path; India programme terms | Confirm seller eligibility for each engagement |
| Walmart / walmart | Partial | US setup-to-performance; Walmart registration guide | Confirm GoPortals' precise US service scope |
| Etsy / etsy | Partial | Listing story and creative eligibility; Etsy standards | Confirm seller location and product eligibility |
| Noon / noon | Partial | Country comparison, FBN/FBP where available; seller FAQ | Confirm country and cross-border eligibility |
| Takealot / takealot | Partial | South Africa catalogue handoff; official seller overview | Confirm seller-location eligibility and scope |
| Amazon Global / amazon-global | Partial | US, UK and UAE comparison; Global Selling reference | Verify store-specific compliance with qualified advisers |

Each new page has a unique title, description, H1, task-specific copy, process,
FAQ, contextual contact link and related services. The pages share a body
section renderer with individual section ordering, diagrams and worked
records. Selected desktop sections use platform-specific grid arrangements.
Platform-specific client proof remains subject to company confirmation.
No client result is attributed to a platform without evidence.

## Search, taxonomy and technical checks

| Requirement | Status | Evidence and remaining work |
| --- | --- | --- |
| Seven services and category taxonomy | Done | `website.ts`, `marketplaceServices.ts`, category links and sitemap preserve seven services and group quick-commerce platforms. Frozen hero wording may need separate review. |
| Titles, descriptions, H1, canonical, robots | Done | Page metadata and `BaseLayout.astro`; built-page verifier checks rendered HTML. |
| Sitemap and discovery | Done | `public/sitemap.xml`, `public/llms.txt`, internal links and service JSON-LD updated. Search engines decide indexing. |
| Query and landing-page research | Partial | Public web search sampled service, platform and country buyer terms. Intent map below is a hypothesis. No joined query-to-page data was available. |
| Search Console live inspection | Blocked | Desktop Search Console opened its public introduction rather than an authenticated property dashboard. No live URL Inspection or filtered reports were obtained. |
| Search Console export | Done | User-provided ZIP was read privately. Separate query, page, country, device and date tables were reviewed. Data is excluded from this file and from public assets. |
| Legacy URLs | Partial | Public GET returned 200 with HTML refresh, noindex and canonical to the corresponding service page for /training/ and /listing/. /projects/, /about-leaders/ and /hello-world/?replytocom=1 returned 404. Local Astro redirects exist for training and listing. Confirm HTTP redirects at the host after any approved release. |
| Performance | Partial | Local browser lab measurements are available. No controlled pre-change Lighthouse baseline or field INP was available. Field CWV needs sufficient real traffic. |
| Accessibility and responsive | Partial | Browser checks cover five widths. Native details and links are keyboard accessible. Full manual 200% zoom, assistive technology and real-device testing remain. |
| Forms and interactions | Partial | Existing form unit tests run without live submissions. Desktop Edge loaded onboarding after starting the server outside the sandbox. No live enquiry submitted. |

### Intent hypotheses

Broad ecommerce agency queries belong to Home and /services/. Seller
onboarding belongs to /onboarding/. Product listing optimisation belongs to
/services/listing/. Account-management agency intent belongs to
/services/account-management/. Amazon Ads and marketplace marketing belong to
/services/ads-scaling/. One-off support, strategy and team training belong to
their respective core pages. Amazon and Flipkart management belong to their
named pages. Quick-commerce management belongs to the category hub and named
platform intent to each named page.

India fashion and beauty intent maps to Myntra, Nykaa, Tira and AJIO; retail
marketplace intent to JioMart. India quick-commerce intent maps to Blinkit,
Zepto, Instamart, Flipkart Minutes and Amazon Now. US Walmart, international
Etsy, UAE/Middle East noon and South Africa Takealot map to their named pages.
US, UK and UAE Amazon expansion maps to Amazon Global. These are editorial
hypotheses. No volumes, ranks or query/page associations are inferred.

Public web search returned comparable agency pages including
[Rise Up Ecom](https://riseupecom.in/ecommerce-account-management-services),
[Mosaic Brands](https://www.mosaicbrands.in/quick-commerce-agency/),
[SellerPlex](https://sellerplex.com/walmart/),
[Burst](https://www.burst-marketplace.com/amazon-services/) and
[Ecommerce Counsel](https://www.bizcommunity.com/article/ecommerce-counsel-named-to-the-takealot-seller-success-network-620991a).
These establish examples of commercial intent, not GoPortals rankings.
Search results are not a controlled country-specific Google SERP study.
Related questions, ads and local result layouts still need a dedicated
country-by-country Google review. Official platform references are linked
from the corresponding local guides. Tira and Flipkart Minutes references
establish platform identity, not a verified universal seller workflow.

After an approved release, compare equal 28- and 90-day periods with
query-filtered page, country and device reports. Separate brand from
non-brand, compare CTR at similar positions and track qualified enquiries
without sending form contents to analytics. Google controls indexing and
snippet presentation.
