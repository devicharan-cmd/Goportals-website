import { blogPosts } from './blogPosts';
import { insightGuides } from './insightGuides';

// Editorial links connect resources to the services that address the same task.
const resourceTopics: Record<string, string[]> = {
  'ai-a-plus-content-amazon-flipkart': ['amazon', 'flipkart', 'listing'],
  'myntra-listing-return-reduction-rto': ['myntra', 'listing', 'account-management'],
  'amazon-india-deal-fees-2027': ['amazon', 'ads-scaling', 'account-management'],
  'amazon-simplified-gst-registration-rule-14b': ['amazon', 'onboarding'],
  'blinkit-seller-onboarding-process': ['blinkit', 'quick-commerce', 'onboarding'],
  'marketplace-fee-wars-2027-seller-margins': ['amazon', 'flipkart', 'ads-scaling'],
  'blinkit-vs-instamart-vs-flipkart-minutes': ['blinkit', 'instamart', 'flipkart-minutes', 'quick-commerce'],
  'amazon-seller-growth-guide': ['amazon', 'listing', 'ads-scaling'],
  'india-quick-commerce-report': ['quick-commerce', 'blinkit', 'zepto', 'instamart', 'flipkart-minutes'],
  'd2c-marketplace-launch-checklist': ['onboarding', 'listing', 'consultation'],
};

export const editorialResources = [
  ...blogPosts.map((post) => ({
    slug: post.slug,
    title: post.title,
    description: post.description,
    href: `/blog/${post.slug}/`,
  })),
  ...insightGuides.map((guide) => ({
    slug: guide.slug,
    title: guide.title,
    description: guide.description,
    href: `/insights/${guide.slug}/`,
  })),
];

export function resourcesForTopic(topic: string) {
  return editorialResources.filter((resource) => resourceTopics[resource.slug]?.some((key) => topic.includes(key)));
}

export function relatedEditorialResources(slug: string) {
  const topics = resourceTopics[slug] ?? [];
  return editorialResources
    .filter((resource) => resource.slug !== slug)
    .map((resource) => ({
      resource,
      overlap: (resourceTopics[resource.slug] ?? []).filter((topic) => topics.includes(topic)).length,
    }))
    .filter((item) => item.overlap > 0)
    .sort((a, b) => b.overlap - a.overlap)
    .slice(0, 3)
    .map((item) => item.resource);
}

export function relatedBlogPosts(slug: string) {
  const topics = resourceTopics[slug] ?? [];
  return blogPosts
    .filter((post) => post.slug !== slug)
    .map((post) => ({
      post,
      overlap: (resourceTopics[post.slug] ?? []).filter((topic) => topics.includes(topic)).length,
    }))
    .sort((a, b) => b.overlap - a.overlap || b.post.date.localeCompare(a.post.date))
    .slice(0, 3)
    .map(({ post }) => post);
}
