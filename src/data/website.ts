export const siteContact = {
  email: 'sales@goportals.co',
  phone: '+91 85050 27350',
  phoneHref: 'tel:+918505027350',
  emailHref: 'https://mail.google.com/mail/?view=cm&fs=1&to=sales%40goportals.co&su=Marketplace%20growth%20enquiry',
  whatsapp: 'https://wa.me/918505027350?text=Hi%20GoPortals%2C%20I%27d%20like%20to%20discuss%20marketplace%20growth.',
  mapsHref: 'https://www.google.com/maps/place/GoPortal+Solutions/@21.1437141,72.8048402,17z/data=!3m1!4b1!4m6!3m5!1s0x3be053fafdee7ee5:0xd7ef18d69e115f56!8m2!3d21.1437141!4d72.8048402!16s%2Fg%2F11vjjct0h5',
  city: 'Surat, Gujarat, India',
} as const;

export const socialLinks = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/goportals/' },
  { name: 'Instagram', href: 'https://www.instagram.com/goportals/' },
  { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61561741283434' },
  { name: 'X', href: 'https://x.com/Goportalsol' },
] as const;

export const founders = [
  { name: 'Sahil Gupta', role: 'Co-founder', image: 'founder-sahil.jpg', email: 'sahilgupta@goportals.co', linkedin: 'https://www.linkedin.com/in/sahil-gupta-6a2230150/', phone: '+91 85050 27350', phoneHref: 'tel:+918505027350' },
  { name: 'Amit Kr. Taunk', role: 'Co-founder', image: 'founder-amit.jpg', email: siteContact.email, linkedin: 'https://www.linkedin.com/in/amit-r-taunk-2a9bb2a2/', phone: '+91 70416 70015', phoneHref: 'tel:+917041670015' },
] as const;

export const primaryNavigation = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about/' },
  { label: 'Case studies', href: '/case-studies/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Insights', href: '/insights/' },
  { label: 'Contact us', href: '/contact/' },
] as const;

export const serviceNavigationLabels: Record<string, string> = {
  '01': 'Marketplace seller onboarding',
  '02': 'Listing and catalogue management',
  '03': 'Marketplace account management',
  '04': 'Marketplace advertising and scaling',
  '05': 'On-demand marketplace support',
  '06': 'E-commerce consultation',
  '07': 'Marketplace seller training',
};

export const services = [
  {
    id: 'listing', stage: 'LAUNCH', number: '02', title: 'Marketplace listing & catalogue management', shortTitle: 'Listings & catalogue',
    summary: 'Build accurate, searchable product detail pages and move products through marketplace approval.',
    intro: 'Your catalogue is often the first salesperson a shopper meets. We structure product information for marketplace search, clarity and conversion.',
    image: 'challenge-visibility.jpg', imageAlt: 'A shopper comparing products while browsing a marketplace app', visualLabel: 'Search-ready catalogue, built product by product',
    capabilityTitle: 'Better product data, ready for each platform',
    capabilities: ['Keyword research, titles and descriptions', 'Basic and advanced listing content', 'A+ content and brand-store tasks', 'Bulk catalogue uploads and variation setup', 'Category, brand and restricted-product approvals', 'Pricing and quick-commerce catalogue mapping'],
    steps: ['Review product data and marketplace rules', 'Research search terms and competitor listings', 'Create or improve catalogue content', 'Submit, resolve issues and verify live pages'],
    emphasis: 'Product imagery is supplied by the brand; listing support does not include product photoshoots.',
    href: '/services/listing/', theme: 'catalogue',
  },
  {
    id: 'account-management', stage: 'RUN', number: '03', title: 'Marketplace account management', shortTitle: 'Account management',
    summary: 'Keep the day-to-day work across marketplaces moving with a dedicated, category-aware team.',
    intro: 'Marketplace growth depends on consistent operations. One team coordinates the account details that can otherwise get lost across seller consoles.',
    image: 'challenge-operations.jpg', imageAlt: 'Orders being prepared for marketplace fulfilment', visualLabel: 'A steady operating rhythm across accounts',
    capabilityTitle: 'The work behind a healthy marketplace account',
    capabilities: ['Daily account and listing-health checks', 'Suppressed listing and policy issue follow-up', 'Inventory and pricing coordination', 'Promotions, coupons and marketplace events', 'Reviews, ratings and returns monitoring', 'Performance reporting and reconciliation support'],
    steps: ['Map account priorities and operating risks', 'Set category-specific checks and owners', 'Review issues, stock, pricing and promotions', 'Share actions and performance on a regular cadence'],
    emphasis: 'A dedicated team keeps the operational details visible and follows through on agreed actions.',
    href: '/services/account-management/', theme: 'operations',
  },
  {
    id: 'ads-scaling', stage: 'GROW', number: '04', title: 'Marketplace advertising & SEO', shortTitle: 'Advertising & SEO',
    summary: 'Improve paid and organic product discovery through marketplace advertising and search optimization.',
    intro: 'Marketplace visibility depends on both well-managed campaigns and relevant, search-ready product information.',
    image: 'growth-ads.svg', imageAlt: 'Illustrative marketplace advertising dashboard marked sample data', visualLabel: 'Campaign illustration · sample data',
    capabilityTitle: 'Paid campaigns and organic discovery',
    capabilities: ['Marketplace campaign setup and management', 'Keyword research and search-term optimization', 'Bid, budget and campaign adjustments', 'Advertising audits and performance analysis', 'Marketplace SEO improvements for product listings'],
    steps: ['Review the catalogue, campaigns and goals', 'Identify advertising and search opportunities', 'Prioritize changes to campaigns and listings', 'Monitor performance and refine the approach'],
    emphasis: 'Illustrative visuals are labelled sample data. No live account or client advertising data is shown.',
    href: '/services/ads-scaling/', theme: 'growth',
  },
  {
    id: 'brand-consultation', stage: 'SUPPORT', number: '06', title: 'Brand consultation', shortTitle: 'Brand consultation',
    summary: 'Review marketplace opportunities, category context, pricing and margins to plan practical next steps.',
    intro: 'A focused consultation helps brands make informed decisions about their marketplace direction and next steps.',
    image: 'growth-pricing.svg', imageAlt: 'Illustrative marketplace planning dashboard marked sample data', visualLabel: 'Marketplace planning · sample data',
    capabilityTitle: 'Advice shaped around your brand and marketplace audit',
    capabilities: ['Marketplace positioning and strategy', 'Category and competitor analysis', 'Assortment and catalogue opportunities', 'Marketplace entry and expansion planning', 'Marketplace account and brand review', 'Listing content and marketplace SEO gaps', 'Advertising account audit and analysis', 'Prioritized opportunities and improvement areas'],
    steps: ['Share the brand context and goals', 'Review the category and current marketplace presence', 'Discuss options, gaps and priorities', 'Agree practical next steps'],
    emphasis: 'Recommendations and audit findings depend on the information available and are discussed with the brand.',
    href: '/services/consultation/', theme: 'advisory',
  },
  {
    id: 'custom-on-demand', stage: 'SUPPORT', number: '05', title: 'Custom, On-Demand support', shortTitle: 'Custom, On-Demand',
    summary: 'Get specialist help for a defined marketplace task such as reinstatement, catalogue fixes or competitor research.',
    intro: 'Bring us a specific marketplace task. We can help with account or listing reinstatement, catalogue fixes, A+ content, store pages, creative work, or competitor and category research.',
    image: 'challenge-operations.jpg', imageAlt: 'Marketplace orders being prepared for fulfilment', visualLabel: 'Specialist help for a defined marketplace task',
    capabilityTitle: 'Focused support for the work you need done',
    capabilities: ['Account or listing reinstatement', 'Catalogue fixes and bulk uploads', 'A+ content, store pages and creative tasks', 'Competitor and category research'],
    steps: ['Define the task and desired outcome', 'Review the relevant account, listing or category details', 'Complete the agreed specialist work', 'Share the completed work and practical next steps'],
    emphasis: 'Custom support is scoped to the specific task agreed with the brand.',
    href: '/services/custom-on-demand/', theme: 'advisory',
  },
  {
    id: 'training', stage: 'SUPPORT', number: '07', title: 'E-commerce training', shortTitle: 'E-commerce training',
    summary: 'Give founders and in-house teams practical skills for running marketplace accounts with confidence.',
    intro: 'Hands-on training helps teams understand their seller consoles, complete recurring tasks and build repeatable operating habits.',
    image: 'mosaic-delivery.jpg', imageAlt: 'Marketplace parcels moving through delivery', visualLabel: 'Learn the workflow. Practice the operation.',
    capabilityTitle: 'Practical skills for marketplace teams',
    capabilities: ['Seller account and dashboard overview', 'Brand registry, listings and cataloguing', 'Pricing, deals, promotions and coupons', 'Advertising, keyword research and marketplace SEO', 'Account health, Safe-T claims and POA basics', 'Reconciliation, SOPs and daily checklists'],
    steps: ['Set learning goals for the team', 'Review the relevant marketplace workflows', 'Practice key tasks with guided instruction', 'Leave with checklists and next steps'],
    emphasis: 'Training is tailored to founders, existing teams and people building marketplace operations skills.',
    href: '/services/training/', theme: 'learning',
  },
] as const;

export const serviceOffers = [
  { number: '01', stage: 'LAUNCH', body: 'Onboarding', title: 'We open the doors', summary: 'Choose the right platforms and prepare seller accounts, documents, brand registry and fulfilment for launch.', points: ['Pick the right platforms and seller model for your category', 'Seller account registration, tax and document checks', 'Brand registry and trademark-linked listing protection', 'Fulfilment set-up: FBA, Flipkart Assured, warehouses, dark stores'], calloutLabel: 'You get:', callout: 'verified seller accounts, ready to list — no back-and-forth with seller support.', icon: 'service-onboarding.svg', href: '/onboarding/', theme: 'catalogue' },
  { number: '02', stage: 'LAUNCH', body: 'Listing, Setup & Approvals', title: 'We make products findable', summary: 'Prepare search-ready listings, catalogue content, product data and marketplace approvals.', points: ['Keyword-researched titles, bullets and descriptions', 'A+ content, image and video briefs, size charts', 'Category, brand and restricted-product approvals', 'Bulk catalogue upload, variations, pricing and city mapping for quick commerce'], calloutLabel: 'You get:', callout: 'approved listings that show up in search and convert.', icon: 'service-audit.svg', href: '/services/listing/', theme: 'catalogue' },
  { number: '03', stage: 'RUN', body: 'Account Management', title: 'A dedicated manager for your brand', summary: 'Keep account health, stock, pricing, promotions and reporting moving across marketplaces.', points: ['Daily account health, suppressed listings and policy issues', 'Stock planning and placement in your top-selling regions', 'Pricing, coupons and sale events — Prime Day, Big Billion Days, Black Friday', 'Reviews, ratings and returns, with a monthly performance report'], calloutLabel: 'You get:', callout: 'a healthy store that sells every day, without you chasing it.', icon: 'service-account.svg', href: '/services/account-management/', theme: 'operations' },
  { number: '04', stage: 'GROW', body: 'Ads & Scaling', title: 'Ad spend that pays back', summary: 'Manage marketplace ads and search optimization, then scale campaigns against agreed goals.', points: ['Amazon, Flipkart, Myntra, Walmart and quick-commerce ads', 'Keyword harvesting, negatives, bids and day-parting', 'ROAS / ACOS targets set with you up front', 'Scale proven products to new platforms and countries'], calloutLabel: 'You get:', callout: 'more sales per rupee or dollar spent, tracked every week.', icon: 'service-ads.svg', href: '/services/ads-scaling/', theme: 'growth' },
  { number: '05', stage: 'SUPPORT', body: 'Custom, On-Demand', title: 'Pay per task', summary: 'Get specialist help for a defined task such as reinstatement, catalogue fixes or competitor research.', points: ['Account or listing reinstatement', 'Catalogue fixes and bulk uploads', 'A+ content, store page, creatives', 'Competitor and category research'], calloutLabel: 'Best for:', callout: 'brands with a team that need a specialist for one job.', icon: 'service-audit.svg', href: '/services/custom-on-demand/', theme: 'advisory' },
  { number: '06', stage: 'SUPPORT', body: 'Consultation', title: 'Strategy & audit', summary: 'Review marketplace opportunities, category context, pricing and margins to plan practical next steps.', points: ['Full audit: account, listings, ads', 'Pricing and margin structure', 'Entry plan for a new platform or country'], calloutLabel: 'Best for:', callout: 'founders deciding where to go next, and how.', icon: 'service-consultation.svg', href: '/services/consultation/', theme: 'advisory' },
  { number: '07', stage: 'SUPPORT', body: 'Training', title: 'Build your in-house team', summary: 'Build practical marketplace skills with hands-on training, operating procedures and daily checklists.', points: ['Seller Central, Flipkart and ads consoles', 'SOPs and daily checklists', 'Live, hands-on sessions'], calloutLabel: 'Best for:', callout: 'brands that want to run marketplaces themselves.', icon: 'service-training.svg', href: '/services/training/', theme: 'learning' },
] as const;

type ClientLogo = { name: string; file: string | null; background?: string; international?: boolean };

export const clients: readonly ClientLogo[] = [
  { name: 'Pepperfry', file: 'client-pepperfry.webp' }, { name: 'Wakeup India', file: 'client-wakeup.webp' },
  { name: 'French Crown', file: 'client-french-crown.webp', international: true }, { name: 'Mirrah', file: null },
  { name: 'Frizty', file: 'client-frizty.webp' }, { name: 'Vensia', file: 'client-vensia.webp', international: true },
  { name: 'Jivraj 9 Tea Group', file: 'client-jivraj9.webp' }, { name: 'Nature Up', file: 'client-naturup.webp' },
  { name: 'Troovy', file: 'client-troovy.webp' }, { name: 'Hydra Kombucha', file: 'client-hydra-kombucha.webp' },
  { name: 'Briqre', file: 'client-briqre.webp' }, { name: 'JKobi Mobile Accessories', file: null },
  { name: 'Georgic', file: 'client-georgic.webp', international: true }, { name: 'LuvBath', file: 'client-luvbath.webp' },
  { name: 'OPAA Homes', file: 'client-opaa-homes.webp', background: '#103849' }, { name: 'Dolfit', file: 'client-dolfit.webp' },
  { name: 'Wanderlooms', file: 'client-wanderlooms.webp' }, { name: 'Rekha Maniyar Fashions', file: 'client-rekhae-maniyar-transparent.png' },
  { name: 'The Tinted Story', file: 'client-tinted-story.webp' }, { name: 'LoveVeda', file: null, international: true },
  { name: 'Skin Elements', file: 'client-skin-elements.webp' }, { name: 'Authentic Biotics', file: 'client-authentic-biotics.webp', international: true },
  { name: 'PE Birds', file: 'client-pe-birds.webp', background: '#103849' }, { name: 'Karaki Origins', file: 'client-karaki-origins.webp' },
  { name: 'Bayla Skin', file: 'client-bayla-skin.webp' }, { name: 'Aqua Libra', file: 'client-aqua-libra.webp' },
  { name: 'Aesthetic Nation', file: 'client-aesthetic-nation.webp' }, { name: 'Kosintta', file: 'client-kosintta.webp' },
  { name: 'Priority', file: null }, { name: 'Jutie Pie', file: null },
  { name: 'Vediko Origins', file: 'client-vediko-origins.webp' }, { name: 'Jalbala', file: 'client-jalbala.webp' },
  { name: 'Kottonmantra', file: 'client-kottonmantra.webp' }, { name: 'Marca Disati', file: 'client-marca-disati.webp' },
  { name: 'Kosintta', file: 'client-kosintta.webp' }, { name: 'Tencha', file: 'client-tencha.webp' },
  { name: 'Pujia Mills', file: null }, { name: 'Purity and Trust Mark', file: null },
  { name: 'Sulfar', file: null, international: true }, { name: 'Filori', file: 'client-filori.webp' },
  { name: 'Malu', file: 'client-malu.webp', background: '#103849' }, { name: 'Restofit', file: 'client-restofit.webp' },
  { name: 'Nixy', file: null }, { name: 'Walta Elite', file: 'client-walta-elite.webp', background: '#103849' },
] as const;

export const marketplaces = [
  { group: 'India', deck: 'Reach every Indian shopper', platforms: [
    { name: 'Amazon India', logo: 'market-amazon.webp', alt: 'Amazon' },
    { name: 'Flipkart', logo: 'market-flipkart.webp', alt: 'Flipkart' },
    { name: 'Myntra', logo: 'market-myntra.webp', alt: 'Myntra' },
    { name: 'Nykaa', logo: 'market-nykaa-fashion.webp', alt: 'Nykaa Fashion' },
    { name: 'Tira', logo: 'market-tira.webp', alt: 'Tira' },
    { name: 'AJIO', logo: 'market-ajio.webp', alt: 'AJIO' },
    { name: 'JioMart', logo: 'market-jiomart.jpg', alt: 'JioMart' },
  ] },
  { group: 'Quick commerce', deck: 'Meet quick-commerce demand', platforms: [
    { name: 'Blinkit', logo: 'market-blinkit.jpg', alt: 'Blinkit' },
    { name: 'Zepto', logo: 'market-zepto.svg', alt: 'Zepto' },
    { name: 'Swiggy Instamart', logo: 'market-instamart.jpg', alt: 'Instamart by Swiggy' },
    { name: 'Flipkart Minutes', logo: 'market-flipkart.jpg', alt: 'Flipkart' },
    { name: 'Amazon Now', logo: 'market-amazon.jpg', alt: 'Amazon' },
  ] },
  { group: 'Global', deck: 'US, UK, UAE and beyond', platforms: [
    { name: 'Amazon Global', logo: 'market-amazon.jpg', alt: 'Amazon' },
    { name: 'Walmart', logo: 'market-walmart.svg', alt: 'Walmart' },
    { name: 'Etsy', logo: 'market-etsy.svg', alt: 'Etsy' },
    { name: 'Noon', logo: 'market-noon.svg', alt: 'Noon' },
    { name: 'Takealot', logo: 'market-takealot.svg', alt: 'Takealot' },
  ] },
] as const;

export const categories = [
  { name: 'Home, Kitchen & Living', brands: ['Pepperfry', 'Wakeup', 'Restofit', 'OPAA Homes', 'LuvBath', 'Dolfit', 'PE Birds', 'Briqre', 'Eatons'] },
  { name: 'Fashion', brands: ['French Crown', 'Filori Studio', 'Rekha Maniyar', 'The Tinted Story', 'Wanderlooms', 'Kottonmantra', 'Marca Disati', 'Aesthetic Nation'] },
  { name: 'Beauty & Personal Care', brands: ['Frizty', 'Vensia', 'Skin Element', 'Bayla Skin'] },
  { name: 'Food & Beverage', brands: ['Karaki Origins', 'Jivraj Tea', 'Naturup', 'Troovy', 'Hydra Kombucha', 'Kosintta', 'Tencha', 'Vediko Origins', 'Aqua Libra', 'Jalbala'] },
  { name: 'Electronics & Accessories', brands: ['Jkobi', 'Walta', 'Intl. Gift House'] },
  { name: 'Health & Medical Care', brands: ['Malu Healthcare', 'Authentic Biotics'] },
  { name: 'Pet & Animal Nutrition', brands: ['Georgic'] },
] as const;

export const caseStudies = [
  {
    name: 'Rekha Maniyar', category: 'Fashion', revenueBefore: '₹6 L', revenueAfter: '₹31.8 L', multiplier: '5.3×', growth: '+430%', duration: '7 months',
    challenge: ['Poor stock planning in key regions', 'Other sellers mapping to listings', 'High returns and high ad cost of sales'],
    work: ['Warehouse-wise SKU forecasting', 'Brand registry and listing protection', 'Size charts and product video in listing strategy', 'Post-sale follow-up to reduce returns', 'CPC reduction, negative keywords and spend shifted to winning products'],
    file: 'client-rekhae-maniyar-transparent.png', alt: 'Rekha Maniyar Fashions black wordmark', theme: 'fashion',
  },
  {
    name: 'Troovy', category: 'Ketchup & sauces', revenueBefore: '₹3 L', revenueAfter: '₹13.5 L', multiplier: '4.5×', growth: '+350%', duration: '4 months',
    challenge: ['Unstable daily sales', 'Rising CPC and falling conversion', 'Low ROAS and average order value', 'Slow delivery'],
    work: ['Full-day campaign testing and day-parting', 'Lower CPC, wider targeting and negative keywords', 'Combos, cross-selling and Subscribe & Save', 'Stock replicated to top-selling states for faster delivery'],
    file: 'client-troovy.webp', alt: 'Troovy brand mark', theme: 'food',
  },
  {
    name: 'Wakeup India', category: 'Home furniture', revenueBefore: '₹1 Cr', revenueAfter: '₹4.1 Cr', multiplier: '4.1×', growth: '+310%', duration: '3 months',
    challenge: ['Crowded, price-led category', 'Weak customer experience', 'Broad and phrase-match ad overspend', 'Complex shipping and logistics'],
    work: ['Clear positioning beyond price', 'Richer listings and product videos', 'Post-sale feedback to reduce avoidable returns', 'Spend shifted to high-converting products', 'Cost-effective, safer packaging'],
    file: 'client-wakeup.webp', alt: 'Wakeup India brand mark', theme: 'home',
  },
] as const;

export const processSteps = [
  { label: 'Day 1', title: 'Free audit call', body: 'We review your accounts, listings and advertising—or, if you’re new, we’ll work from the start.' },
  { label: 'Week 1', title: 'Clear plan', body: 'Platforms, services, targets and a fixed scope. Clear targets for revenue, ACoS and TACoS, agreed before we start.' },
  { label: 'First 30 days', title: 'Launch or fix', body: 'Onboarding, listings, approvals and account clean-up, with ads set to agreed targets.' },
  { label: 'Every month', title: 'Scale & report', body: 'Regular check-ins, monthly reporting and expansion when the numbers support it.' },
] as const;

export const blogArticle = {
  title: 'Ecommerce Growth Guide: Customer Experience, Content & SEO',
  description: 'Practical ecommerce guidance on customer experience, product discovery, trustworthy content, social media and SEO for growing online brands.',
  sections: [
    { title: '1. Focus on customer experience to increase conversions', body: 'From the first visit through post-purchase support, every interaction should feel fast, simple and intuitive.', points: ['Fast-loading ecommerce experience', 'Mobile-friendly product discovery', 'Clear product navigation and search', 'Simple, secure checkout'] },
    { title: '2. Personalization is essential for modern ecommerce', body: 'Shoppers expect relevant experiences shaped around their interests, behavior and location. Use customer insight to make product discovery more useful.', points: ['Relevant product recommendations', 'Audience-aware campaigns', 'Offers aligned to market and location'] },
    { title: '3. Build trust with strong ecommerce branding', body: 'A clear and consistent brand helps shoppers feel confident when they buy online.', points: ['Accurate product information', 'Clear return, refund and shipping policies', 'Authentic customer feedback', 'Consistent communication across channels'] },
    { title: '4. Use content marketing to drive organic traffic', body: 'Useful content can answer shoppers’ questions, support discovery and build authority over time.', points: ['Product guides and comparisons', 'Helpful category articles', 'Genuine customer success stories', 'Seasonal shopping guides'] },
    { title: '5. Use social media to support discovery', body: 'Social channels can help brands introduce products, share useful information and connect with shoppers. Choose partners and channels that fit the audience and product.', points: ['Show products in relevant contexts', 'Build trust with clear, authentic information', 'Measure qualified traffic and outcomes'] },
    { title: '6. Optimize ecommerce SEO and performance', body: 'Clear product information, useful metadata and fast pages help products become easier to discover and shop.', points: ['Keyword-aware product pages', 'Useful titles and descriptions', 'Fast, accessible mobile pages', 'Optimized images and site structure'] },
  ],
} as const;
