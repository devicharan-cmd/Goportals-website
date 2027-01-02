import { rule14bArticle } from './rule14bArticle.ts';
import rule14bMeta from './rule14b-meta.json' with { type: 'json' };
import { blinkitArticle } from './blinkitArticle.ts';
import blinkitMeta from './blinkit-meta.json' with { type: 'json' };
import { feeWarsArticle } from './feeWarsArticle.ts';
import feeWarsMeta from './feeWars-meta.json' with { type: 'json' };
import { quickCompareArticle } from './quickCompareArticle.ts';
import quickCompareMeta from './quick-compare-meta.json' with { type: 'json' };
import { myntraReturnsArticle, myntraReturnsToc, myntraReturnsFaqs } from './myntraReturnsArticle.ts';
import { aiAplusArticle, aiAplusToc, aiAplusFaqs } from './aiAplusArticle.ts';

export interface BlogTable {
  headings: string[];
  rows: string[][];
}

export interface BlogSection {
  title: string;
  paragraphs: string[];
  table?: BlogTable;
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  seoTitle?: string;
  intro?: string;
  description: string;
  category: string;
  platform: string;
  date: string;
  minutes: number;
  image: string;
  imageSmall: string;
  imageMedium: string;
  imageVector?: string;
  imageAlt: string;
  articleHtml?: string;
  toc?: { id: string; title: string }[];
  sections: BlogSection[];
  faqs: { question: string; answer: string }[];
  sources: { label: string; href: string }[];
  related: { label: string; href: string }[];
}

export function formatBlogDate(date: string): string {
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(date + 'T00:00:00Z'));
}

// Add new posts here. The index and static article routes use the same collection.
export const blogPosts: BlogPost[] = [{
  slug: 'ai-a-plus-content-amazon-flipkart',
  title: 'AI A+ Content for Amazon and Flipkart: A Seller Guide',
  seoTitle: 'AI A+ Content for Amazon & Flipkart: Seller Guide',
  intro: 'Plan product images, write useful A+ content and prepare seven practical AI prompts for Amazon and Flipkart listings.',
  description: 'Learn how to plan AI assisted A+ content for Amazon India and Flipkart, with image guidance, seven prompts, upload steps and conversion measurement.',
  category: 'Listing optimisation',
  platform: 'Amazon & Flipkart',
  date: '2027-01-02',
  minutes: 9,
  image: '/sites/goportals/ai-aplus/cover-1440.webp',
  imageSmall: '/sites/goportals/ai-aplus/cover-480.webp',
  imageMedium: '/sites/goportals/ai-aplus/cover-960.webp',
  imageAlt: 'GoPortals AI A+ content guide for Amazon and Flipkart with dried chilli product and serving photos',
  articleHtml: aiAplusArticle,
  toc: aiAplusToc,
  sections: [],
  faqs: aiAplusFaqs,
  sources: [],
  related: [],
}, {
  slug: 'myntra-listing-return-reduction-rto',
  title: 'Myntra Listing and Return Reduction: Fashion RTO Playbook',
  seoTitle: 'Myntra Listing & Return Reduction: Fashion RTO Guide',
  intro: 'Practical steps for fashion sellers to improve size charts, investigate returns and reduce undelivered orders.',
  description: 'Reduce Myntra fashion returns and RTO with better listings, size charts, return reason analysis, a cost example and a 30 day action plan.',
  category: 'Fashion selling',
  platform: 'Myntra',
  date: '2027-01-01',
  minutes: 10,
  image: '/sites/goportals/myntra-returns-cover-1440.webp',
  imageSmall: '/sites/goportals/myntra-returns-cover-480.webp',
  imageMedium: '/sites/goportals/myntra-returns-cover-960.webp',
  imageAlt: 'GoPortals Myntra fashion returns playbook showing a kurta listing, size chart and return reasons',
  articleHtml: myntraReturnsArticle,
  toc: myntraReturnsToc,
  sections: [],
  faqs: myntraReturnsFaqs,
  sources: [],
  related: [],
}, {
  slug: 'amazon-india-deal-fees-2027',
  title: 'Amazon.in Deal Fees from January 2027: What Sellers Should Know',
  description: 'Understand the ₹25 daily upfront fee, 0.25% variable fee and ₹500 cap, with worked examples and practical ways to budget for Amazon India deals.',
  category: 'Amazon selling',
  platform: 'Amazon.in',
  date: '2026-12-25',
  minutes: 7,
  image: '/sites/goportals/blog-amazon-deal-fees-1440.webp',
  imageSmall: '/sites/goportals/blog-amazon-deal-fees-480.webp',
  imageMedium: '/sites/goportals/blog-amazon-deal-fees-960.webp',
  imageVector: '/sites/goportals/blog-amazon-deal-fees-cover.svg',
  imageAlt: 'GoPortals guide to Amazon.in deal fees for January 2027, with a shopping deal illustration',
  sections: [
    {
      title: 'What is the Amazon.in deal fee?',
      paragraphs: [
        'Amazon’s seller guidance states that deals running on Amazon.in from 5 January 2027 incur a two-part fee. The upfront component is ₹25 per ASIN per day. For products with variations, it is charged once per Parent ASIN. The variable component is 0.25% of deal sales, capped at ₹500 per Parent ASIN per day.',
        'A deal created before 5 January can still incur the fee for days it runs on or after that date. The upfront fee applies even when the deal produces no sales. Figures below exclude applicable taxes such as GST. Check the current terms in Seller Central before scheduling.',
      ],
    },
    {
      title: 'Calculate the daily fee',
      paragraphs: [
        'For each Parent ASIN, calculate 0.25% of that day’s deal sales and limit the result to ₹500. Add the ₹25 upfront charge. Sum the daily amounts across the deal period. The variable cap is reached at ₹2,00,000 in daily deal sales.',
        'For example, ₹50,000 in one day gives a variable fee of ₹125 and a total daily fee of ₹150. At ₹5,00,000 in one day, the variable fee is capped at ₹500, making the total ₹525.',
      ],
    },
    {
      title: 'Amazon deal fee examples',
      paragraphs: ['These examples are per Parent ASIN. Multi-day examples assume sales are distributed evenly where relevant. Percentages are rounded.'],
      table: {
        headings: ['Duration', 'Deal sales', 'Upfront', 'Variable', 'Total fee', 'Share of sales'],
        rows: [
          ['3 days', '₹15,000', '₹75', '₹37.50', '₹112.50', '0.75%'],
          ['7 days', '₹1,00,000', '₹175', '₹250', '₹425', '0.43%'],
          ['1 day', '₹0', '₹25', '₹0', '₹25', '—'],
          ['1 day', '₹5,00,000', '₹25', '₹500', '₹525', '0.11%'],
          ['3 days', '₹1,50,000', '₹75', '₹375', '₹450', '0.30%'],
        ],
      },
    },
    {
      title: 'Why the daily cap matters',
      paragraphs: [
        'The ₹500 variable cap resets each day. With ₹6,00,000 spread equally over three days, the variable fee totals ₹1,500 and the upfront fee totals ₹75, giving ₹1,575. If all sales occur on one day of the same three-day deal, the variable fee is ₹500 and the total is ₹575.',
        'Forecast sales day by day when budgeting. The example illustrates the fee calculation and should not be a reason to hold back sales.',
      ],
    },
    {
      title: 'Budget a seven-day deal across your catalogue',
      paragraphs: ['The fixed fee grows with the number of Parent ASINs. The lower estimate assumes no sales and the upper estimate assumes each parent reaches the variable cap every day. Actual fees depend on daily sales.'],
      table: {
        headings: ['Parent ASINs', 'Upfront only', 'Maximum fee'],
        rows: [['1', '₹175', '₹3,675'], ['5', '₹875', '₹18,375'], ['10', '₹1,750', '₹36,750'], ['25', '₹4,375', '₹91,875']],
      },
    },
    {
      title: 'Check whether the deal is profitable',
      paragraphs: [
        'Compare the fee with incremental contribution, accounting for the discount, advertising and other selling costs. A promotion can also reduce margin on orders that would have happened at full price.',
        'To cover a ₹450 deal fee alone, a contribution margin of ₹10, ₹20 or ₹30 per ₹100 of incremental sales requires ₹4,500, ₹2,250 or ₹1,500 in extra sales respectively. This simple break-even calculation excludes other changes in costs.',
      ],
    },
    {
      title: 'Seven ways to control deal costs',
      paragraphs: ['Use these checks before scheduling a promotion and review the outcome afterward.'],
      bullets: [
        'Choose products with steady demand, strong ratings and healthy margins.',
        'Match the duration to expected demand. Every extra day adds an upfront charge.',
        'Remove weak listings that are unlikely to sell during the deal.',
        'Check stock availability so a stock-out does not waste the promotion.',
        'Review titles, images, bullets and A+ content before sending traffic.',
        'Set an advertising budget and an ACOS or ROAS target before launch.',
        'Compare units, margin, fees and ad spend with a normal trading period.',
      ],
    },
  ],
  faqs: [
    { question: 'When do the Amazon.in deal fees start?', answer: 'Amazon’s guidance says the fees apply to deals running on or after 5 January 2027, including previously scheduled deals for days from that date.' },
    { question: 'Are product variations charged separately?', answer: 'The upfront fee is charged once per Parent ASIN for products with variations. The variable cap also applies at Parent ASIN level.' },
    { question: 'Do I pay if my deal makes no sales?', answer: 'Yes. A one-day deal with no sales still incurs the ₹25 upfront fee.' },
    { question: 'What is the maximum daily deal fee?', answer: 'For one Parent ASIN, the stated maximum is ₹525 per day before applicable taxes, comprising ₹25 upfront and ₹500 variable.' },
  ],
  sources: [{ label: 'Amazon Seller Central India — deal fees', href: 'https://sellercentral.amazon.in/help/hub/reference/external/G202111590?locale=en-in' }],
  related: [
    { label: 'Amazon account management', href: '/services/amazon-account-management/' },
    { label: 'Marketplace ads and scaling', href: '/services/ads-scaling/' },
    { label: 'Marketplace account management', href: '/services/account-management/' },
  ],
}, {
  slug: 'amazon-simplified-gst-registration-rule-14b',
  title: 'GST in a new state without an office: how Rule 14B works for Amazon sellers',
  description: 'How Amazon sellers can get GST in a new state without an office: who qualifies under Rule 14B, the ₹2.5 lakh limit, portal steps and what can go wrong.',
  category: 'Amazon selling',
  platform: 'Amazon.in',
  date: '2026-12-26',
  minutes: 8,
  image: '/sites/goportals/blog-rule-14b-cover-1440.webp',
  imageSmall: '/sites/goportals/blog-rule-14b-cover-480.webp',
  imageMedium: '/sites/goportals/blog-rule-14b-cover-960.webp',
  imageAlt: 'GoPortals guide to GST in new states for Amazon sellers, showing a fulfilment centre and Rule 14B checklist',
  articleHtml: rule14bArticle,
  toc: rule14bMeta.toc,
  sections: [],
  faqs: rule14bMeta.faqs,
  sources: [],
  related: [],
}, {
  slug: 'blinkit-seller-onboarding-process',
  title: 'Blinkit seller onboarding, step by step',
  seoTitle: 'Blinkit Seller Onboarding Process 2026: Step-by-Step Guide',
  intro: 'What to prepare, who decides, and how stock reaches its first order.',
  description: 'How to sell on Blinkit in 2026: eligibility, documents, barcodes, charges, warehouse checks and going live, with a checklist and margin calculator.',
  category: 'Quick commerce',
  platform: 'Blinkit',
  date: '2026-12-28',
  minutes: 12,
  image: '/sites/goportals/blog-blinkit-onboarding-cover-1440.webp',
  imageSmall: '/sites/goportals/blog-blinkit-onboarding-cover-480.webp',
  imageMedium: '/sites/goportals/blog-blinkit-onboarding-cover-960.webp',
  imageAlt: 'Blinkit seller onboarding guide by GoPortals, showing documents, product labels and submission for review',
  articleHtml: blinkitArticle,
  toc: blinkitMeta.toc,
  sections: [],
  faqs: blinkitMeta.faqs,
  sources: [],
  related: [],
}, {
  slug: 'marketplace-fee-wars-2027-seller-margins',
  title: 'Marketplace Fee Wars 2027: How Zero-Referral & Commission Shifts Actually Impact Seller Margins',
  seoTitle: 'Marketplace Fee Wars 2027: Amazon & Flipkart Seller Margins',
  intro: 'Commission is zero on most products under ₹1,000. Here is what still comes out of each order, what Amazon changes in early 2027, and how to price around it.',
  description: 'How zero referral fees and zero commission change seller margins on Amazon.in and Flipkart: the ₹1,000 cliff, hidden costs, 2027 changes and five checks.',
  category: 'Marketplace strategy',
  platform: 'Amazon & Flipkart',
  date: '2026-12-30',
  minutes: 6,
  image: '/sites/goportals/blog-fee-wars-cover-1440.webp',
  imageSmall: '/sites/goportals/blog-fee-wars-cover-480.webp',
  imageMedium: '/sites/goportals/blog-fee-wars-cover-960.webp',
  imageAlt: 'GoPortals guide to marketplace fees on Amazon and Flipkart in 2027',
  articleHtml: feeWarsArticle,
  toc: feeWarsMeta.toc,
  sections: [],
  faqs: feeWarsMeta.faqs,
  sources: [],
  related: [],
}, {
  slug: 'blinkit-vs-instamart-vs-flipkart-minutes',
  title: 'Blinkit vs Swiggy Instamart vs Flipkart Minutes: Which is best for your category and city?',
  seoTitle: 'Blinkit vs Instamart vs Flipkart Minutes: Best for Sellers?',
  intro: 'Blinkit, Swiggy Instamart or Flipkart Minutes? Compare stores, cities, stock rules and category fit, then use our flowchart to pick your first platform.',
  description: 'Blinkit, Swiggy Instamart or Flipkart Minutes? Compare stores, cities, stock rules and category fit, then use our flowchart to pick your first platform.',
  category: 'Quick commerce',
  platform: 'Blinkit, Instamart & Flipkart Minutes',
  date: '2026-12-31',
  minutes: 17,
  image: '/sites/goportals/blog-quick-compare-cover-1440.webp',
  imageSmall: '/sites/goportals/blog-quick-compare-cover-480.webp',
  imageMedium: '/sites/goportals/blog-quick-compare-cover-960.webp',
  imageAlt: 'GoPortals quick-commerce guide comparing Blinkit, Swiggy Instamart and Flipkart Minutes by demand, category and city',
  articleHtml: quickCompareArticle,
  toc: quickCompareMeta.toc,
  sections: [],
  faqs: quickCompareMeta.faqs,
  sources: [],
  related: [],
}];
