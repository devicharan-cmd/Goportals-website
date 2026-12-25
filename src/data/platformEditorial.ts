export interface PlatformEditorial {
  layout: 'map' | 'sheet' | 'path' | 'timeline' | 'lanes';
  problem: string;
  deliverable: string;
  checkpoints: [string, string, string];
  question: string;
  answer: string;
}

export const platformEditorial: Record<string, PlatformEditorial> = {
  'myntra-account-management': {
    layout: 'map',
    problem: 'Fashion styles can have several sizes and colours. A size chart attached to the wrong style makes the fit difficult to judge. Review the style family before changing individual records.',
    deliverable: 'We can organise a style-to-variant review showing the approved size chart, colour images and missing attributes for your team to confirm.',
    checkpoints: ['Match style IDs to colour images', 'Check size charts against each style', 'Review corrections before submission'],
    question: 'Can a size chart be reused?',
    answer: 'Only where the actual garment measurements and fit match. Confirm the current category requirements with Myntra before submitting.',
  },
  'nykaa-account-management': {
    layout: 'sheet',
    problem: 'Beauty shoppers compare ingredients, quantity and usage. Conflicting claims between the pack and listing create uncertainty, especially when several shades share a product name.',
    deliverable: 'We can prepare an asset sheet linking each shade and pack size to approved images, ingredient information and claims for brand review.',
    checkpoints: ['Collect approved pack information', 'Match shade names and images', 'Review claims with the brand'],
    question: 'Can the listing include clinical claims?',
    answer: 'Use only substantiated, approved claims that meet applicable rules and platform requirements. The brand must verify the evidence.',
  },
  'tira-account-management': {
    layout: 'path',
    problem: 'A beauty brand preparing for Tira needs to understand the proposed assortment and the evidence behind each product claim. Access and category acceptance need separate confirmation.',
    deliverable: 'We can organise a readiness brief with brand authorisation, product information and visual assets, then record questions for the platform team.',
    checkpoints: ['Confirm the applicable entry process', 'Prepare the brand and product brief', 'Record review feedback and owners'],
    question: 'Does preparing a brief guarantee acceptance?',
    answer: 'No. Tira determines access and product acceptance. Confirm current requirements directly before committing inventory.',
  },
  'ajio-account-management': {
    layout: 'timeline',
    problem: 'A fashion assortment can become fragmented when style data, size stock and dispatch plans are maintained separately. Seasonal changes make ownership especially important.',
    deliverable: 'We can prepare an assortment review that connects style readiness to available sizes and dispatch responsibilities for the agreed AJIO scope.',
    checkpoints: ['Review styles and size availability', 'Confirm pricing and dispatch inputs', 'Track corrections through handover'],
    question: 'Who approves the catalogue?',
    answer: 'AJIO determines platform acceptance. Your team approves product facts and commercial terms before submission.',
  },
  'jiomart-account-management': {
    layout: 'lanes',
    problem: 'Pack size and product identifiers need to match the stock record. A multipack mapped to a single-unit SKU can cause confusion in both the listing and operations.',
    deliverable: 'We can build a SKU-to-stock exception list with the product identifier, expected pack and owner of each correction.',
    checkpoints: ['Match identifiers and pack sizes', 'Compare catalogue and stock inputs', 'Assign discrepancies for review'],
    question: 'Can stock be updated without a review?',
    answer: 'Confirm the source of inventory and the account permissions first. The brand remains responsible for accurate stock data.',
  },
  'blinkit-account-management': {
    layout: 'map',
    problem: 'A product may be listed yet unavailable in a particular location. Reviewing national totals alone can obscure local stock gaps.',
    deliverable: 'We can organise an illustrative location-by-SKU review, flag availability exceptions and identify the responsible replenishment contact.',
    checkpoints: ['Confirm locations in scope', 'Compare approved SKUs with availability', 'Escalate gaps to the agreed owner'],
    question: 'Can you guarantee city coverage?',
    answer: 'No. Blinkit controls platform coverage and acceptance. Confirm locations and operating terms before planning supply.',
  },
  'zepto-account-management': {
    layout: 'lanes',
    problem: 'Replenishment decisions depend on available stock, planned supply and the location concerned. An outdated stock feed can make a shortage hard to diagnose.',
    deliverable: 'We can prepare a replenishment board separating stock-data corrections from actual supply gaps, with a next action for each.',
    checkpoints: ['Review stock and replenishment inputs', 'Identify data or supply exceptions', 'Confirm ownership and follow-up'],
    question: 'Who handles replenishment?',
    answer: 'Responsibilities depend on the commercial and fulfilment arrangement. Agree the brand and platform contacts at the start.',
  },
  'instamart-account-management': {
    layout: 'sheet',
    problem: 'An assortment handoff needs consistent pack information, prices and location availability. A missing attribute can delay review of an otherwise ready product.',
    deliverable: 'We can prepare an assortment handoff sheet with approved product details and outstanding questions for the brand and platform contacts.',
    checkpoints: ['Collect pack and price inputs', 'Check location-level availability', 'Share unresolved items for review'],
    question: 'Does every city use the same assortment?',
    answer: 'Confirm the agreed locations and assortment with the platform. Availability can differ by location and product.',
  },
  'flipkart-minutes-account-management': {
    layout: 'timeline',
    problem: 'A promotion needs the right products and stock in the agreed locations. Event eligibility and pricing must be confirmed before the brand commits supply.',
    deliverable: 'We can organise a pre-event checklist and a post-event issue review covering product readiness, approved prices and availability.',
    checkpoints: ['Confirm event scope and eligible SKUs', 'Monitor agreed availability inputs', 'Review exceptions after the event'],
    question: 'Is participation guaranteed?',
    answer: 'No. Flipkart determines eligibility and participation. Confirm the current programme and location scope first.',
  },
  'amazon-now-account-management': {
    layout: 'path',
    problem: 'Fast-delivery availability can depend on local programme access and stock. Confirm the current Amazon Now programme and market before planning work.',
    deliverable: 'Where the programme is available, we can organise a discrepancy log linking product, location, evidence and the responsible contact.',
    checkpoints: ['Confirm programme access and scope', 'Review listing and stock discrepancies', 'Escalate unresolved issues for decision'],
    question: 'Is Amazon Now available in every market?',
    answer: 'Availability and eligibility vary. Confirm the current programme directly with Amazon before relying on this service.',
  },
  'walmart-account-management': {
    layout: 'path',
    problem: 'Walmart Marketplace setup involves business verification, product identifiers and fulfilment planning. US shipping and returns arrangements should be reviewed alongside item data.',
    deliverable: 'We can organise a setup-to-review plan separating application inputs, item corrections and fulfilment decisions for the brand to approve.',
    checkpoints: ['Review business and item inputs', 'Check shipping and returns plans', 'Review account and item performance'],
    question: 'Does Walmart approve every application?',
    answer: 'No. Walmart Marketplace determines eligibility. Confirm current registration requirements and product restrictions directly.',
  },
  'etsy-account-management': {
    layout: 'map',
    problem: 'Etsy buyers need an accurate account of how an item was made, designed, handpicked or sourced. Product eligibility depends on Etsy’s creativity standards.',
    deliverable: 'We can review a listing story against approved photos, production details and shop policies, including relevant production-partner disclosures.',
    checkpoints: ['Review product eligibility and origin', 'Match images to the actual item', 'Check descriptions and shop policies'],
    question: 'Can any resold product be listed?',
    answer: 'No. Etsy limits eligible items under its creativity standards. Check the current policy for the specific product.',
  },
  'noon-account-management': {
    layout: 'lanes',
    problem: 'Noon operates country-specific seller workflows. Business registration, tax documentation and fulfilment arrangements need to be checked for the target market.',
    deliverable: 'We can prepare a country comparison of required inputs and the available Fulfilled by noon or partner-fulfilled options for discussion.',
    checkpoints: ['Identify the target country', 'Review applicable business documents', 'Compare available fulfilment choices'],
    question: 'Can one country’s documents be reused?',
    answer: 'Requirements depend on seller location and target country. Review the relevant noon registration guidance before applying.',
  },
  'takealot-account-management': {
    layout: 'sheet',
    problem: 'For South African marketplace operations, catalogue identifiers, pricing and stock records need to agree before a fulfilment handoff can be planned.',
    deliverable: 'We can organise a catalogue-to-fulfilment checklist showing missing product data and stock decisions for your team to confirm.',
    checkpoints: ['Collect product and price inputs', 'Check stock and catalogue alignment', 'Confirm fulfilment responsibilities'],
    question: 'Who decides product acceptance?',
    answer: 'Takealot controls seller and product approval. Confirm current requirements and the agreed fulfilment arrangement.',
  },
  'amazon-global-account-management': {
    layout: 'timeline',
    problem: 'Amazon.com, Amazon.co.uk and Amazon.ae have different currencies, product rules and fulfilment considerations. A listing approved in one store may need review in another.',
    deliverable: 'We can prepare a store-by-store comparison of product compliance inputs, local pricing, tax questions and fulfilment responsibilities.',
    checkpoints: ['Select US, UK or UAE stores', 'Review each store’s requirements', 'Agree local pricing and next actions'],
    question: 'Does one account cover every store?',
    answer: 'Amazon offers regional account arrangements subject to eligibility. Confirm registration, tax and compliance requirements for each destination.',
  },
};
