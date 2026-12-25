export interface PlatformExample {
  order: string[];
  caseLabel: string;
  records: [string, string, string][];
}

// Hypothetical working records, never client results or platform dashboards.
export const platformExamples: Record<string, PlatformExample> = {
  'myntra-account-management': {
    order: ['problem', 'diagram', 'scope', 'example', 'process', 'decision'],
    caseLabel: 'Style and size review',
    records: [['Style A · Blue', 'Size chart missing', 'Confirm garment measurements'], ['Style A · Green', 'Image matches colour', 'Retain approved image'], ['Style B · Blue', 'Fit differs from Style A', 'Request a separate chart']],
  },
  'nykaa-account-management': {
    order: ['problem', 'example', 'diagram', 'scope', 'decision', 'process'],
    caseLabel: 'Beauty asset review',
    records: [['Shade 01', 'Pack image shows old label', 'Request current approved pack image'], ['Shade 02', 'Volume differs from copy', 'Confirm volume from packaging'], ['Range', 'Claim lacks evidence', 'Remove pending brand approval']],
  },
  'tira-account-management': {
    order: ['problem', 'scope', 'process', 'diagram', 'example', 'decision'],
    caseLabel: 'Brand readiness questions',
    records: [['Brand', 'Authorisation to be confirmed', 'Request approved brand documents'], ['Assortment', 'Proposed beauty range', 'Collect pack and ingredient data'], ['Access', 'Entry route unconfirmed', 'Verify directly with Tira']],
  },
  'ajio-account-management': {
    order: ['diagram', 'problem', 'example', 'process', 'scope', 'decision'],
    caseLabel: 'Seasonal assortment review',
    records: [['Style A', 'Two sizes available', 'Confirm size-level stock'], ['Style B', 'Dispatch owner pending', 'Assign the brand contact'], ['Style C', 'Price awaiting approval', 'Hold until approved']],
  },
  'jiomart-account-management': {
    order: ['problem', 'diagram', 'example', 'decision', 'scope', 'process'],
    caseLabel: 'Pack-to-stock reconciliation',
    records: [['SKU A', 'Single unit in stock file', 'Match single-unit listing'], ['SKU B', 'Twin pack in catalogue', 'Verify pack identifier'], ['SKU C', 'Stock source differs', 'Confirm authoritative stock record']],
  },
  'blinkit-account-management': {
    order: ['example', 'problem', 'diagram', 'decision', 'process', 'scope'],
    caseLabel: 'Location availability review',
    records: [['Location A · SKU 1', 'Stock input available', 'Monitor agreed stock feed'], ['Location B · SKU 1', 'Stock gap reported', 'Contact replenishment owner'], ['Location B · SKU 2', 'Listing under review', 'Check listing status separately']],
  },
  'zepto-account-management': {
    order: ['diagram', 'example', 'problem', 'scope', 'process', 'decision'],
    caseLabel: 'Replenishment exception board',
    records: [['Stock feed', 'Update is stale', 'Request a fresh feed'], ['Supply', 'Replenishment not confirmed', 'Confirm supply owner'], ['Review', 'Location mismatch', 'Reconcile location identifiers']],
  },
  'instamart-account-management': {
    order: ['example', 'scope', 'problem', 'diagram', 'process', 'decision'],
    caseLabel: 'Assortment handoff sheet',
    records: [['Pack A', 'Approved size and image', 'Include in handoff'], ['Pack B', 'Price not approved', 'Return to brand for review'], ['Location C', 'Assortment unconfirmed', 'Check with platform contact']],
  },
  'flipkart-minutes-account-management': {
    order: ['diagram', 'process', 'problem', 'example', 'scope', 'decision'],
    caseLabel: 'Promotion readiness review',
    records: [['Before', 'Eligibility not confirmed', 'Verify current programme scope'], ['During', 'Availability issue reported', 'Record affected SKU and location'], ['After', 'Issue remains open', 'Assign follow-up with brand']],
  },
  'amazon-now-account-management': {
    order: ['problem', 'example', 'process', 'diagram', 'decision', 'scope'],
    caseLabel: 'Availability escalation record',
    records: [['ASIN A', 'Programme eligibility pending', 'Check current Amazon terms'], ['ASIN B', 'Offer data mismatch', 'Review approved product record'], ['Location', 'Coverage change proposed', 'Confirm programme obligations']],
  },
  'walmart-account-management': {
    order: ['diagram', 'scope', 'problem', 'example', 'process', 'decision'],
    caseLabel: 'US setup review',
    records: [['Business', 'Verification pending', 'Check registration inputs'], ['Item', 'Identifier needs review', 'Confirm approved product ID'], ['Returns', 'US arrangement pending', 'Agree fulfilment responsibility']],
  },
  'etsy-account-management': {
    order: ['example', 'diagram', 'problem', 'process', 'scope', 'decision'],
    caseLabel: 'Listing story review',
    records: [['Item origin', 'Designed by seller', 'Confirm accurate origin statement'], ['Images', 'Production partner involved', 'Review relevant disclosures'], ['Shop policy', 'Dispatch estimate unconfirmed', 'Confirm actual processing time']],
  },
  'noon-account-management': {
    order: ['problem', 'example', 'decision', 'diagram', 'scope', 'process'],
    caseLabel: 'Country operation comparison',
    records: [['UAE', 'Registration inputs pending', 'Confirm UAE requirements'], ['Saudi Arabia', 'Fulfilment choice open', 'Check available local options'], ['Egypt', 'Tax inputs unconfirmed', 'Review applicable documentation']],
  },
  'takealot-account-management': {
    order: ['example', 'problem', 'scope', 'diagram', 'decision', 'process'],
    caseLabel: 'South Africa catalogue handoff',
    records: [['Product', 'Identifier incomplete', 'Confirm product record'], ['Price', 'Rand price pending', 'Request brand approval'], ['Stock', 'Handoff owner open', 'Agree fulfilment contact']],
  },
  'amazon-global-account-management': {
    order: ['diagram', 'example', 'decision', 'problem', 'process', 'scope'],
    caseLabel: 'Store readiness comparison',
    records: [['US · .com', 'Dollar pricing pending', 'Review US product requirements'], ['UK · .co.uk', 'Returns plan open', 'Confirm UK arrangements'], ['UAE · .ae', 'Eligibility unconfirmed', 'Check local seller requirements']],
  },
};
