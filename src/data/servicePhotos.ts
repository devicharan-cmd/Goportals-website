export const servicePhotos: Record<string, { file: string; alt: string }> = {
  onboarding: { file: 'onboarding', alt: 'Illustrative marketplace consultant reviewing seller onboarding on a laptop beside a launch checklist' },
  listing: { file: 'listing', alt: 'Illustrative catalogue specialist reviewing product titles, attributes and variations' },
  'account-management': { file: 'account-management', alt: 'Illustrative account manager reviewing a sample seller dashboard with performance, alerts and orders' },
  'ads-scaling': { file: 'ads-scaling', alt: 'Sample advertising workspace for keywords, budgets, bids and campaign review' },
  'custom-on-demand': { file: 'custom-on-demand', alt: 'Sample task workspace for an issue brief, evidence review and handoff' },
  consultation: { file: 'consultation', alt: 'Sample marketplace strategy workspace for channel comparisons and launch priorities' },
  training: { file: 'training', alt: 'Sample seller training workspace with console walkthrough and practice checklist' },
  'amazon-account-management': { file: 'amazon-account-management', alt: 'Sample Amazon seller workspace for catalogue, alerts and campaigns' },
  'flipkart-account-management': { file: 'flipkart-account-management', alt: 'Sample Flipkart workspace for listings, events and account review' },
  'quick-commerce-management': { file: 'quick-commerce-management', alt: 'Sample quick-commerce review of locations, assortment and availability' },
};

export function platformPhoto(slug: string) {
  return {
    file: slug,
    alt: 'Illustrative marketplace seller workspace for ' + slug.replace('-account-management', '').replaceAll('-', ' '),
  };
}









