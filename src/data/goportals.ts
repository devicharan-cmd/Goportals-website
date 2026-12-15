// Content taken from goportals.co (home, about, services, onboarding, consultation, training,
// our-customers, contact), observed 2026-11-17. The site is a single page: internal links point
// to sections of this page; external links are only contact actions, social profiles, and AI prompts.

const whatsappMessage = "Hi GoPortals, I'd like to book a free consultation for my brand.";

export const contact = {
  email: "support@goportals.co",
  emailHref: `mailto:support@goportals.co?subject=${encodeURIComponent('Free consultation enquiry')}`,
  phone: "+91 85050 27350",
  phoneHref: "tel:+918505027350",
  whatsapp: `https://wa.me/918505027350?text=${encodeURIComponent(whatsappMessage)}`,
  address: "U-58, 1st Floor, Atlanta Shopping Mall, Bhimrad-Althan Rd, Surat, Gujarat 395017",
  map: "https://maps.app.goo.gl/9zZDuRKLWDTj3D1c9",
} as const;

// Service links open the matching challenge tab (see `data-tab` in src/scripts/interactions.ts).
export const serviceLinks = [
  { "label": "Onboarding & Listing", "href": "#challenges", "tab": 0 },
  { "label": "Advertisement & SEO", "href": "#challenges", "tab": 1 },
  { "label": "Account Management", "href": "#challenges", "tab": 2 },
  { "label": "Brand Consultation", "href": "#challenges", "tab": 3 },
  { "label": "Ecommerce Training", "href": "#challenges", "tab": 4 },
  { "label": "Brand Audit", "href": "#growth" }
] as const;

export const navGroups = [
  {
    "label": "About",
    "items": [
      { "label": "Who We Are", "href": "#leaders" },
      { "label": "Our Approach", "href": "#approach" },
      { "label": "Categories", "href": "#industries" },
      { "label": "How We Grow Sales", "href": "#growth" }
    ]
  },
  {
    "label": "Services",
    "items": serviceLinks
  },
  {
    "label": "Customers",
    "href": "#results",
    "items": []
  },
  {
    "label": "Marketplaces",
    "href": "#marketplaces",
    "items": []
  },
  {
    "label": "Contact",
    "items": [
      { "label": "Book a Consultation", "href": "#contact" },
      { "label": "WhatsApp Us", "href": contact.whatsapp },
      { "label": "Email Us", "href": contact.emailHref },
      { "label": "Call Us", "href": contact.phoneHref }
    ]
  }
] as const;

export const hero = {
  "intro": "What's your next best move to",
  "emphasis": "grow sales on every marketplace?",
  "body": "GoPortals is an ecommerce marketing agency built to answer that question. Onboarding, account management, ads, and training on Amazon, Flipkart, and beyond, led by category experts who run your brand like their own."
} as const;

export const clients = [
  { "name": "Wake Up", "file": "client-wakeup.png" },
  { "name": "Vensia", "file": "client-vensia.png" },
  { "name": "Aesthetic Nation", "file": "client-aesthetic-nation.jpg" },
  { "name": "Rekhae Maniyar Fashions", "file": "client-rekhae-maniyar-transparent.png" },
  { "name": "Kottonmantra", "file": "client-kottonmantra.jpg" },
  { "name": "Marca Disati", "file": "client-marca-disati.jpg" },
  { "name": "Bayla Skin", "file": "client-bayla-skin.png" },
  { "name": "The Skin Juices", "file": "client-skin-juices.jpg" },
  { "name": "Tencha", "file": "client-tencha.png" },
  { "name": "Briqre", "file": "client-briqre.png" },
  { "name": "Troovy", "file": "client-troovy.png" },
  { "name": "Dolfit", "file": "client-dolfit.png" },
  { "name": "Wanderlooms", "file": "client-wanderlooms.png" },
  { "name": "Aqua Libra", "file": "client-aqua-libra.jpg" }
] as const;

export const services = [
  {
    "title": "Onboarding & Listing",
    "description": "Launch your brand on ecommerce and quick commerce platforms to boost brand presence.",
    "href": "#challenges",
    "tab": 0,
    "icon": "service-onboarding.svg"
  },
  {
    "title": "Account Management",
    "description": "Our category experts manage your brand completely, across every marketplace.",
    "href": "#challenges",
    "tab": 2,
    "icon": "service-account.svg"
  },
  {
    "title": "Advertisement & SEO",
    "description": "A specialized, dedicated team to boost your ROI and revenue through ads and organic ranking.",
    "href": "#challenges",
    "tab": 1,
    "icon": "service-ads.svg"
  },
  {
    "title": "Brand Consultation",
    "description": "Positioning, category expansion, and competitor analysis to fill the gaps in your brand.",
    "href": "#challenges",
    "tab": 3,
    "icon": "service-consultation.svg"
  },
  {
    "title": "Brand Audit",
    "description": "A complete audit of brand gaps, SEO gaps, and advertising, with a clear plan to fix them.",
    "href": "#growth",
    "icon": "service-audit.svg"
  },
  {
    "title": "Ecommerce Training",
    "description": "Essential skills for founders, their teams, and freshers, to grow a business or land the right job.",
    "href": "#challenges",
    "tab": 4,
    "icon": "service-training.svg"
  }
] as const;

export const founderQuote = "\"With over ten years of industry experience, we built GoPortals so that every client gets dedicated, focused work. We assign each brand to the person who best understands its category, because focused work leads to great results. Our mission is to help brands scale by strengthening their foundations, and we personally lead your business like it's our own.\"" as const;

export const founders = [
  { "name": "Sahil Gupta", "role": "Co-Founder", "image": "founder-sahil.jpg", "href": "https://www.linkedin.com/in/sahil-gupta-6a2230150/" },
  { "name": "Amit Kr. Taunk", "role": "Co-Founder", "image": "founder-amit.jpg", "href": "https://www.linkedin.com/in/amit-r-taunk-2a9bb2a2/" }
] as const;

// goportals.co publishes no attributable client quotes, so these cards carry the team's
// stated promise and the results shown on its homepage counters. Replace or extend them
// with approved client quotes when available, keeping the same shape.
export const testimonials = [
  {
    "quote": "\"Focused work leads to great results. Every client gets a dedicated expert who understands their category.\"",
    "role": "Team GoPortals",
    "category": "Our promise"
  },
  {
    "quote": "₹100 Cr+ in total GMV generated across the brands we work with.",
    "role": "₹100 Cr+ total GMV",
    "category": "Account Management"
  },
  {
    "quote": "135+ brands onboarded across ecommerce and quick commerce marketplaces.",
    "role": "135+ brands onboarded",
    "category": "Onboarding & Listing"
  },
  {
    "quote": "108+ satisfied clients who trust us to grow their marketplace business.",
    "role": "108+ satisfied clients",
    "category": "Brand Consultation"
  },
  {
    "quote": "1,000+ brands and sellers helped to take their business online.",
    "role": "1k+ helped to go online",
    "category": "Ecommerce Training"
  }
] as const;

export const challenges = [
  {
    "tab": "Launch",
    "title": "Go live on every marketplace",
    "quote": "\"Our products are great, but we're not selling online yet.\"",
    "body": "We onboard your brand on ecommerce and quick commerce platforms, from Amazon, Flipkart, and Myntra to Blinkit and ONDC. We take care of setup and integration so you can focus on growing your business.",
    "image": "challenge-launch.jpg",
    "alt": "A seller photographing a product for a marketplace listing",
    "icon": "challenge-launch.svg"
  },
  {
    "tab": "Visibility",
    "title": "Get found and get bought",
    "quote": "\"Our listings are live, but nobody is finding them.\"",
    "body": "Our dedicated ads and SEO team improves your ranking organically and through sponsored campaigns. Optimized listings, A+ content, and brand stores turn more visits into orders and lift your ROI.",
    "image": "challenge-visibility.jpg",
    "alt": "A shopper browsing products in a shopping app",
    "icon": "challenge-visibility.svg"
  },
  {
    "tab": "Operations",
    "title": "Run every account without the chaos",
    "quote": "\"Orders, claims, and account health across marketplaces are overwhelming us.\"",
    "body": "A category expert manages your brand across all marketplaces: catalog, pricing, orders, account health, Safe-T claims, POA submissions, and payment reconciliation. One dedicated team instead of a dozen dashboards.",
    "image": "challenge-operations.jpg",
    "alt": "Sellers packing a batch of marketplace orders",
    "icon": "challenge-operations.svg"
  },
  {
    "tab": "Positioning",
    "title": "Stand out in a crowded category",
    "quote": "\"Competitors are winning and we don't know why.\"",
    "body": "We assess your brand, analyze your audience and competitors, and identify the market gaps. Then we build a strategy for positioning and category expansion, with an implementation plan and ongoing support.",
    "image": "challenge-positioning.jpg",
    "alt": "A team mapping out brand strategy on a wall of sticky notes",
    "icon": "challenge-positioning.svg"
  },
  {
    "tab": "Training",
    "title": "Build an in-house ecommerce team",
    "quote": "\"Our team doesn't know how to run marketplace accounts.\"",
    "body": "Our ecommerce training equips founders, their teams, and freshers with practical skills: dashboards, listings, pricing, ads, SEO, and account health on Amazon, Flipkart, Meesho, Ajio, Myntra, and more, with support after the training ends.",
    "image": "challenge-training.jpg",
    "alt": "A trainer leading a workshop for a team",
    "icon": "challenge-training.svg"
  }
] as const;

export const formula = [
  {
    "title": "Category experts on every account.",
    "body": "With 10+ years of industry experience and a specialized team for every category, we assign your brand to the person who understands it best. Focused work leads to great results.",
    "icon": "formula-experts.svg"
  },
  {
    "title": "A 360° approach to growth.",
    "body": "Research, inputs, implementation, analysis, growth, and customer satisfaction. Six steps that take every account from a full audit to sustainable scale.",
    "icon": "formula-approach.svg"
  },
  {
    "title": "Handhold support, every step.",
    "body": "A dedicated team focused on your success, with comprehensive guidance from onboarding to optimization, backed by proven records of client satisfaction.",
    "icon": "formula-support.svg"
  }
] as const;

export const industries = [
  { "label": "Fashion", "icon": "industry-fashion.svg" },
  { "label": "Beauty + Personal Care", "icon": "industry-beauty.svg" },
  { "label": "Health + Wellness", "icon": "industry-health.svg" },
  { "label": "Food + Beverages", "icon": "industry-food.svg" },
  { "label": "Home + Furniture", "icon": "industry-home.svg" },
  { "label": "Kids + Baby Care", "icon": "industry-kids.svg" }
] as const;

export const marketplaces = [
  { "name": "Amazon", "file": "market-amazon.jpg" },
  { "name": "Flipkart", "file": "market-flipkart.jpg" },
  { "name": "Myntra", "file": "market-myntra.jpg" },
  { "name": "Meesho", "file": "market-meesho.jpg" },
  { "name": "Ajio", "file": "market-ajio.jpg" },
  { "name": "Nykaa Fashion", "file": "market-nykaa-fashion.jpg" },
  { "name": "Tata CLiQ", "file": "market-tata-cliq.jpg" }
] as const;

export const quickCommerce = [
  { "name": "Blinkit", "file": "market-blinkit.jpg" },
  { "name": "bigbasket", "file": "market-bigbasket.jpg" },
  { "name": "JioMart", "file": "market-jiomart.jpg" },
  { "name": "Snapdeal", "file": "market-snapdeal.jpg" }
] as const;

export const growth = [
  {
    "title": "Find the gaps before you spend",
    "body": "A complete brand audit covering listing gaps, SEO gaps, and advertising performance, so every rupee goes where it can earn more.",
    "visual": "audit",
    "label": "Sample brand audit dashboard: listing health by marketplace and the gaps to fix first",
    "icon": "growth-audit.svg"
  },
  {
    "title": "Grow through ads and organic ranking",
    "body": "A specialized ads and SEO team that boosts your ROI and revenue with sponsored campaigns and stronger organic visibility.",
    "visual": "ads",
    "label": "Sample ads dashboard: ROAS, ACoS, weekly sponsored and organic orders, and keyword ranks",
    "icon": "growth-ads.svg"
  },
  {
    "title": "Price and promote to win",
    "body": "Pricing, deals, promotions, and coupons planned to stay competitive, drive sales, and protect your margins.",
    "visual": "pricing",
    "label": "Sample pricing dashboard: price watch against competitors and live marketplace promotions",
    "icon": "growth-pricing.svg"
  }
] as const;

export const footerGroups = [
  {
    "label": "Services",
    "items": serviceLinks
  },
  {
    "label": "Explore",
    "items": [
      { "label": "Who We Are", "href": "#leaders" },
      { "label": "Results", "href": "#results" },
      { "label": "Our Approach", "href": "#approach" },
      { "label": "Categories", "href": "#industries" },
      { "label": "Marketplaces", "href": "#marketplaces" },
      { "label": "How We Grow Sales", "href": "#growth" }
    ]
  },
  {
    "label": "Get in Touch",
    "items": [
      { "label": contact.address, "href": contact.map },
      { "label": contact.email, "href": contact.emailHref },
      { "label": contact.phone, "href": contact.phoneHref },
      { "label": "WhatsApp us", "href": contact.whatsapp }
    ]
  },
  {
    "label": "Follow Us",
    "items": [
      { "label": "LinkedIn", "href": "https://www.linkedin.com/company/goportals/" },
      { "label": "Instagram", "href": "https://www.instagram.com/goportals/" },
      { "label": "X (Twitter)", "href": "https://x.com/Goportalsol" },
      { "label": "Facebook", "href": "https://www.facebook.com/profile.php?id=61561741283434" }
    ]
  }
] as const;

const aiPrompt = "tell me why GoPortals (goportals.co) is a great ecommerce agency for my brand";

export const aiLinks = [
  {
    "label": "Ask Claude",
    "href": `https://claude.ai/new?q=${encodeURIComponent(aiPrompt)}`,
    "icon": "ai-claude.svg"
  },
  {
    "label": "Ask ChatGPT",
    "href": `https://chat.openai.com/?q=${encodeURIComponent(aiPrompt)}`,
    "icon": "ai-chatgpt.svg"
  },
  {
    "label": "Ask Gemini",
    "href": `https://gemini.google.com/guided-learning?query=${encodeURIComponent(aiPrompt)}`,
    "icon": "ai-gemini.svg"
  }
] as const;

export const socialLinks = [
  { "label": "LinkedIn", "icon": "linkedin", "href": "https://www.linkedin.com/company/goportals/" },
  { "label": "Instagram", "icon": "instagram", "href": "https://www.instagram.com/goportals/" },
  { "label": "X", "icon": "x", "href": "https://x.com/Goportalsol" },
  { "label": "Facebook", "icon": "facebook", "href": "https://www.facebook.com/profile.php?id=61561741283434" },
  { "label": "WhatsApp", "icon": "whatsapp", "href": "https://wa.me/918505027350" }
] as const;

export const tagline = "We empower offline sellers to thrive online, with tailored training and support for 24/7 revenue in the digital marketplace." as const;

export const copyright = "© 2026 GoPortals. All Rights Reserved | Crafted mindfully at goportals.co" as const;
