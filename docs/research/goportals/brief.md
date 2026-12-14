# GoPortals redesign research and route map

Research was completed on 2026-11-27 before implementation. Primary sources were the live GoPortals pages and the 17-page GoPortals Company Profile 2026 PDF. Six supplied Indian and global agency websites were reviewed for information architecture, conversion patterns and service-page presentation. Their brand identities, metrics and unsupported services were not copied.

## Source access and evidence

- GoPortals homepage, About, Services, Contact, Blog, Onboarding, Listing, Sale, Consultation, Training and UGC pages were opened and reviewed. The live site has repeated navigation/footer content and older metrics that conflict with the 2026 profile; the newer profile is the source for current results.
- The company profile was rendered and visually reviewed across all 17 pages. It establishes the warm off-white, deep teal, lime and blue palette; condensed headings; marketplace/client coverage; service sequence; operating process; the three case studies; company metrics; and founder contact information.
- LinkedIn company, About, Services and Posts pages returned an automated-access restriction. No LinkedIn-specific claims or posts were inferred from that source.
- The public WordPress posts API returned one default “Goportal” Hello World entry. The reachable `/blog/` page contains one substantive 2026 ecommerce guide; the redesigned `/blog/` retains its subject matter and page purpose rather than copying the default post or inventing more articles.
- The live Contact page gives two different postal codes for the same street address. The redesign omits the street address until the company confirms it. The support email and phone are consistent across the profile and the live site.
- References reviewed: Foxgle (marketplace/service hierarchy), Ecom Assistance (outcome-led service explanation), EcomGravity (marketplace operations storytelling), AKOI (long-form service organization), A To Z E-Commerce (service/process flow) and HND Solutions (SEO-oriented hierarchy and case-study navigation).

## Company facts used

- Positioning: e-commerce and quick-commerce growth partner; launch, run and scale brands across 17 platforms in India and selected international markets.
- 2026 profile metrics: 150+ brands; ₹55 Cr+ monthly managed sales; 5× median ROAS; up to +430% reported case-study revenue growth.
- Services: onboarding; listing, setup and approvals; account management; ads and scaling; custom on-demand marketplace work; consultation; and training.
- Marketplaces: India (Amazon, Flipkart, Myntra, Nykaa, Tira, AJIO, JioMart); quick commerce (Blinkit, Zepto, Swiggy Instamart, Flipkart Minutes, Amazon Now); global (Amazon Global, Walmart, Etsy, Noon, Takealot). The profile describes activity across India, US, UK and UAE, with other Amazon stores on request.
- Categories and client names are taken from the profile. Only existing local client logo assets are rendered as logos; remaining profile names use text, not fabricated marks.
- Case studies retain the profile's starting/ending monthly sales, growth rates and durations for Rekha Maniyar, Troovy and Wakeup India. No client quotes or extra outcomes were invented.
- Contact: `support@goportals.co`, `+91 85050 27350`, Surat, Gujarat, India. The contact form is local-only and states that entries are neither transmitted nor stored.

## Design and implementation decisions

- Translate the profile rather than reproduce its page layouts: warm off-white surfaces, dark teal sections, controlled lime accents, blue details, editorial typography, thin borders and a few strong numerical proof points.
- Keep Astro 7, static output, existing fonts, existing local imagery and existing dependencies. No backend, API, database, CMS or email service is present or added.
- Prefer company logos, founder photos, marketplace assets and the existing marketplace-specific photos. Sample SVG data visuals are explicitly labelled. Do not use generic office photography, product photoshoot claims or services GoPortals does not offer.
- The UGC route remains an agency inquiry page for the purpose shown on the live website. It does not promise a studio, photography or general video-production service.

## Source-to-local route map

| Local route | Content and owner |
| --- | --- |
| `/` | Homepage; `src/pages/index.astro` |
| `/about/` | Company story, approach and co-founders; `src/pages/about.astro` |
| `/services/` | Seven-service directory; `src/pages/services/index.astro` |
| `/onboarding/` | Onboarding; `src/pages/onboarding.astro` |
| `/services/listing/` | Listings, setup and approvals; `src/pages/services/listing.astro` |
| `/services/account-management/` | Account management; `src/pages/services/account-management.astro` |
| `/services/ads-scaling/` | Marketplace advertising; `src/pages/services/ads-scaling.astro` |
| `/services/custom-on-demand/` | Specialist on-demand marketplace work; redirects to the relevant audit page; `src/pages/services/custom-on-demand.astro` |
| `/services/consultation/` | Consultation and audit; `src/pages/services/consultation.astro` |
| `/services/training/` | Marketplace training; `src/pages/services/training.astro` |
| `/sale/` | Three documented case studies; `src/pages/sale.astro` |
| `/blog/` | Existing 2026 ecommerce guide; `src/pages/blog.astro` |
| `/ugc/` | Existing agency UGC inquiry purpose; `src/pages/ugc.astro` |
| `/contact/` | Verified contact methods and frontend-only form; `src/pages/contact.astro` |

Shared content lives in `src/data/website.ts`; shared route layout and navigation live in `src/layouts/BaseLayout.astro` and `src/components/sites/goportals/`. Search metadata, sitemap and LLM summary must match the verified content.
