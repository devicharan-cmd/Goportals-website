interface MarketplaceService {
  slug: string;
  body: string;
  title: string;
  description: string;
  summary: string;
  audience: string;
  work: { title: string; description: string }[];
  workflow: string[];
  questions: { question: string; answer: string }[];
}

export const marketplaceServices: MarketplaceService[] = [
  {
    slug: 'amazon-account-management',
    body: 'Amazon account management',
    title: 'Amazon Account Management Services',
    description: 'Explore GoPortals Amazon seller account management, from catalogue and account health to inventory, Sponsored Ads and performance reporting.',
    summary: 'GoPortals supports brands selling on Amazon with catalogue management, account operations, advertising and reporting across Amazon India and selected international stores.',
    audience: 'For brands launching on Amazon or managing an existing seller account, the work starts with a review of listings, account health and commercial priorities. We agree on the scope and reporting before ongoing management begins.',
    work: [
      { title: 'Amazon listings and A+ content', description: 'Review product titles, bullet points, descriptions and variation relationships. Coordinate A+ content and Brand Store work where applicable, and follow up on suppressed listings or approval issues.' },
      { title: 'Seller account operations', description: 'Monitor account health, catalogue issues, inventory and pricing. Coordinate stock planning and promotions with the brand, and track reviews and returns for recurring problems.' },
      { title: 'Amazon advertising', description: 'Manage Sponsored Products, Brands and Display campaigns as appropriate. Review search terms, bids and spend against agreed ROAS and ACOS targets.' },
      { title: 'Reporting and expansion', description: 'Review sales, advertising and operational performance together. Use the findings to identify catalogue fixes, stock priorities and opportunities in other Amazon stores.' },
    ],
    workflow: [
      'Review the current catalogue, account health, advertising and inventory with your team.',
      'Agree priorities and responsibilities, then coordinate listing and operational work.',
      'Review performance regularly and use monthly reporting to plan the next actions.',
    ],
    questions: [
      { question: 'Can you help with an existing Amazon seller account?', answer: 'Yes. We can review live listings, account health, pricing, inventory and campaigns, then agree which activities your team wants us to manage.' },
      { question: 'Can you support Amazon stores outside India?', answer: 'GoPortals supports selected Amazon markets including the US, UK and UAE. The scope depends on the store, product category and your existing setup.' },
      { question: 'Can listing or advertising work be handled separately?', answer: 'Yes. Listing optimization and marketplace advertising are available as separate services. We can discuss the tasks and access needed for each.' },
    ],
  },
  {
    slug: 'flipkart-account-management',
    body: 'Flipkart account management',
    title: 'Flipkart Account Management Services',
    description: 'Explore GoPortals Flipkart seller account management for listings, inventory, pricing, offers, advertising and account health in India.',
    summary: 'GoPortals helps brands manage Flipkart seller operations, from catalogue setup and approvals to pricing, promotions, advertising and regular reporting.',
    audience: 'For brands selling on Flipkart, daily catalogue and stock decisions affect which products customers can find and buy. Our team coordinates these activities with your business and keeps the agreed work visible.',
    work: [
      { title: 'Seller setup and catalogue readiness', description: 'Review product data and seller documentation for onboarding. Prepare titles, descriptions, attributes and variations, then follow up on listing approvals and corrections.' },
      { title: 'Pricing, stock and offers', description: 'Coordinate inventory and pricing with your team. Prepare for promotions such as Big Billion Days by reviewing eligible products, available stock and planned offers.' },
      { title: 'Flipkart advertising', description: 'Review campaign targeting, bids and performance for Flipkart ads. Use search-term and product results to refine spend against agreed goals.' },
      { title: 'Account health and reporting', description: 'Track listing issues, reviews, returns and operational concerns. Share regular performance updates and prioritize actions that need input from the brand.' },
    ],
    workflow: [
      'Review seller access, active listings and the issues affecting your account.',
      'Agree the work plan for catalogue, stock, promotions and campaigns.',
      'Review account performance and update priorities with your team each month.',
    ],
    questions: [
      { question: 'Do you help brands launch on Flipkart?', answer: 'Yes. Our onboarding service covers seller registration preparation, documentation, brand registry support and catalogue readiness.' },
      { question: 'Can you manage listings and ads together?', answer: 'Yes. Catalogue work and Flipkart advertising can be included in an agreed scope, with separate tracking for listing issues and campaign performance.' },
      { question: 'How do you prepare for major sale events?', answer: 'We coordinate product selection, pricing, stock and campaign planning with your team, then review results and operational issues after the event.' },
    ],
  },
  {
    slug: 'quick-commerce-management',
    body: 'Quick-commerce management',
    title: 'Quick Commerce Management Services',
    description: 'Explore GoPortals quick-commerce support for Blinkit, Zepto, Swiggy Instamart and Flipkart Minutes, including onboarding, catalogue and availability.',
    summary: 'GoPortals supports brands on quick-commerce platforms including Blinkit, Zepto, Swiggy Instamart and Flipkart Minutes, with catalogue, availability and account operations.',
    audience: 'Quick-commerce work often involves coordinating assortment and availability across locations. We help brands prepare product information, review operational issues and plan the work with their teams.',
    work: [
      { title: 'Platform and onboarding readiness', description: 'Review your product assortment, documentation and fulfilment readiness for the selected platforms. Coordinate applications and follow up on requirements with your team.' },
      { title: 'Catalogue and location mapping', description: 'Prepare product attributes, pack sizes, descriptions and pricing information. Coordinate catalogue mapping and approval issues for the cities and platforms in scope.' },
      { title: 'Availability and promotions', description: 'Review inventory and availability with your operations team. Coordinate pricing and offer plans, and flag catalogue or stock issues that need attention.' },
      { title: 'Visibility and reporting', description: 'Review marketplace performance and advertising opportunities where applicable. Track actions and share reporting so the brand can decide what to prioritize next.' },
    ],
    workflow: [
      'Review the platforms, cities, products and operational requirements in scope.',
      'Coordinate catalogue preparation, availability and outstanding approvals.',
      'Review performance and operational issues regularly with the brand team.',
    ],
    questions: [
      { question: 'Which quick-commerce platforms do you support?', answer: 'Our existing services cover Blinkit, Zepto, Swiggy Instamart and Flipkart Minutes. We review platform requirements and your category before agreeing on scope.' },
      { question: 'Can you help with city-level catalogue mapping?', answer: 'Yes. We coordinate product information, pricing and city mapping as part of the agreed catalogue and onboarding work.' },
      { question: 'Can you manage an existing quick-commerce account?', answer: 'Yes. We can help with catalogue updates, availability checks, offers, account operations and reporting for active accounts.' },
    ],
  },
];
