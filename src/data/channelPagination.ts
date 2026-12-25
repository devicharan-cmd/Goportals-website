import { marketplaceServices } from './marketplaceServices';
import { platformGuides } from './platformGuides';

const channels = [
  ...marketplaceServices.map((item) => ({ slug: item.slug, label: item.body })),
  ...platformGuides.map((item) => ({ slug: item.slug, label: item.name + ' account management' })),
];

export function channelPagination(slug: string) {
  const index = channels.findIndex((item) => item.slug === slug);
  const link = (position: number) => {
    const item = channels[(position + channels.length) % channels.length];
    return { label: item.label, href: '/services/' + item.slug + '/' };
  };
  return { previous: link(index - 1), next: link(index + 1) };
}
