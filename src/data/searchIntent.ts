export const serviceSearchIntent = [
  {
    heading: 'Marketplace registration and launch support',
    terms: 'Marketplace seller onboarding brings ecommerce registration, brand documents and launch planning into one review.',
    question: 'What should a brand prepare before applying?',
    answer: 'Start with the business and bank details, applicable tax records, product catalogue and brand authorisation. Requirements depend on the destination marketplace. For India, review the relevant seller registration and tax requirements with the platform before submitting.',
    links: ['listing', 'account-management'],
  },
  {
    heading: 'Product listing optimisation for marketplace sellers',
    terms: 'Ecommerce catalogue management and product listing optimisation start with accurate product data and useful descriptions.',
    question: 'How do listing search terms differ from website SEO?',
    answer: 'Marketplace search uses its own catalogue fields and policies. Review the terms shoppers use for the product, then match them to accurate titles, attributes and descriptions. For UK and US listings, check local spelling, units and category rules before reusing content.',
    links: ['onboarding', 'account-management'],
  },
  {
    heading: 'Ecommerce marketplace management for active sellers',
    terms: 'A marketplace account management partner helps coordinate seller operations, catalogue updates and reporting within the agreed scope.',
    question: 'When is ongoing account management useful?',
    answer: 'It can help when catalogue changes, stock questions, account alerts and reporting need coordinated ownership. Agree which actions your team approves and which markets are in scope. Amazon, Flipkart and quick-commerce operations have different workflows.',
    links: ['amazon-account-management', 'flipkart-account-management', 'quick-commerce-management'],
  },
  {
    heading: 'Amazon Ads and marketplace PPC management',
    terms: 'Amazon advertising management and marketplace PPC reviews connect campaign targeting, spend and product readiness.',
    question: 'How should sellers compare advertising performance?',
    answer: 'Review attributed sales, spend, ACOS and ROAS alongside margin and stock. Compare campaigns using the same attribution window and market. A stronger reported ROAS alone does not establish profitability or guarantee future returns.',
    links: ['listing', 'account-management'],
  },
  {
    heading: 'One-off ecommerce marketplace support',
    terms: 'One-off ecommerce support can cover marketplace catalogue fixes, seller account questions or a focused research brief.',
    question: 'Can a single marketplace task be scoped separately?',
    answer: 'Describe the affected products or account, provide the relevant evidence and agree the acceptance criteria. A catalogue correction or research brief can be scoped around a defined deliverable. The platform controls any reinstatement decision.',
    links: ['listing', 'consultation'],
  },
  {
    heading: 'Ecommerce strategy and marketplace consulting',
    terms: 'Ecommerce marketplace consulting starts with an account audit and a review of the decisions your team needs to make.',
    question: 'How can a brand assess a new market?',
    answer: 'Compare customer fit, channel eligibility, product compliance, fulfilment, fees and pricing in the destination currency. India, the US, UK and UAE have different selling requirements. Use qualified local advisers for tax and legal decisions.',
    links: ['onboarding', 'account-management'],
  },
  {
    heading: 'Marketplace seller training for in-house teams',
    terms: 'Ecommerce training helps seller and operations teams practise marketplace workflows using relevant examples.',
    question: 'What can a team practise in training?',
    answer: 'Agree the learner level and channel first. A catalogue team can practise reviewing product attributes and variants; an operations team can work through account alerts and reporting. Curriculum and access depend on the agreed scope.',
    links: ['consultation', 'account-management'],
  },
] as const;

export const searchLinkPaths: Record<string, string> = {
  onboarding: '/onboarding/',
  listing: '/services/listing/',
  'account-management': '/services/account-management/',
  'ads-scaling': '/services/ads-scaling/',
  'custom-on-demand': '/services/custom-on-demand/',
  consultation: '/services/consultation/',
  training: '/services/training/',
  'amazon-account-management': '/services/amazon-account-management/',
  'flipkart-account-management': '/services/flipkart-account-management/',
  'quick-commerce-management': '/services/quick-commerce-management/',
};

// Editorial targets based on service scope and observed search intent. These are
// not search volumes, rankings or a list of meta keywords.
export const searchMetadata: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Ecommerce & Marketplace Management Agency',
    description: 'GoPortals supports ecommerce brands with marketplace onboarding, listings, account management and advertising across India, the US, UK and UAE.',
  },
  '/services/': {
    title: 'Ecommerce Marketplace Services & Consulting',
    description: 'Explore marketplace seller onboarding, catalogue optimisation, account management, advertising, consulting and training for ecommerce brands.',
  },
  '/onboarding/': {
    title: 'Marketplace Seller Onboarding & Registration',
    description: 'Plan ecommerce seller registration with support for marketplace selection, documents, brand protection and fulfilment preparation.',
  },
  '/services/listing/': {
    title: 'Ecommerce Product Listing & Catalogue Optimisation',
    description: 'Improve marketplace product titles, attributes, variations and catalogue data with listing optimisation support for online sellers.',
  },
  '/services/account-management/': {
    title: 'Marketplace Account Management Agency',
    description: 'Coordinate ecommerce seller operations, catalogue updates, account health, stock and reporting with GoPortals marketplace management.',
  },
  '/services/ads-scaling/': {
    title: 'Amazon Ads & Marketplace PPC Management',
    description: 'Discuss Amazon advertising management and marketplace PPC support for campaign targeting, spend reviews, ACOS and ROAS reporting.',
  },
  '/services/custom-on-demand/': {
    title: 'On-Demand Ecommerce Marketplace Support',
    description: 'Scope a focused marketplace task, from catalogue corrections and account issues to competitor research and creative briefs.',
  },
  '/services/consultation/': {
    title: 'Ecommerce Marketplace Consulting & Account Audits',
    description: 'Review marketplace strategy, seller account priorities, catalogue and expansion decisions with ecommerce consulting from GoPortals.',
  },
  '/services/training/': {
    title: 'Marketplace Seller & Ecommerce Operations Training',
    description: 'Build in-house seller skills through practical marketplace training for catalogue management, account operations and advertising basics.',
  },
  '/services/amazon-account-management/': {
    title: 'Amazon Seller Account Management Services',
    description: 'Discuss Amazon seller account management for listings, account health, inventory, advertising and reporting in India and selected global stores.',
  },
  '/services/flipkart-account-management/': {
    title: 'Flipkart Seller Account Management India',
    description: 'Coordinate Flipkart seller listings, stock, pricing, promotions, advertising and account health with GoPortals India.',
  },
  '/services/quick-commerce-management/': {
    title: 'Quick Commerce Account Management Services',
    description: 'Review quick-commerce catalogue, location availability and account operations for brands selling on Blinkit, Zepto and Swiggy Instamart.',
  },
};

export const platformSearchTitles: Record<string, string> = {
  'myntra-account-management': 'Myntra Account Management & Fashion Catalogue',
  'nykaa-account-management': 'Nykaa Seller Account & Beauty Listing Management',
  'tira-account-management': 'Tira Seller Account & Beauty Brand Readiness',
  'ajio-account-management': 'AJIO Account Management & Seller Operations',
  'jiomart-account-management': 'JioMart Seller Account & Catalogue Management',
  'blinkit-account-management': 'Blinkit Account Management & Location Support',
  'zepto-account-management': 'Zepto Account Management & Replenishment',
  'instamart-account-management': 'Swiggy Instamart Account & Catalogue Support',
  'flipkart-minutes-account-management': 'Flipkart Minutes Account & Event Support',
  'amazon-now-account-management': 'Amazon Now Seller Availability Review',
  'walmart-account-management': 'Walmart Marketplace Account Management US',
  'etsy-account-management': 'Etsy Shop Management & Listing Support',
  'noon-account-management': 'Noon Account Management for UAE Sellers',
  'takealot-account-management': 'Takealot Account Management South Africa',
  'amazon-global-account-management': 'Amazon Global Account Support in US, UK & UAE',
};
