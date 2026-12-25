import { mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import { platformGuides } from '../src/data/platformGuides.ts';

const root = 'public/sites/goportals';
const output = root + '/marketplace-visuals';
await mkdir(output, { recursive: true });
const encode = async (file) => 'data:image/png;base64,' + (await sharp(file).resize({ width: 240, height: 90, fit: 'inside' }).png().toBuffer()).toString('base64');
const logo = await encode(root + '/logo.png');
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const configs = {
  onboarding: ['Seller onboarding', 'Business readiness', ['Business details', 'Category eligibility', 'Account review']],
  listing: ['Catalogue review', 'Product listing', ['Product title', 'Images and attributes', 'Variation checks']],
  'account-management': ['Account management', 'Seller workspace', ['Account alerts', 'Catalogue status', 'Orders and returns']],
  'ads-scaling': ['Advertising review', 'Campaign workspace', ['Target keywords', 'Budget and bids', 'Performance review']],
  'custom-on-demand': ['Focused support', 'Task workspace', ['Issue brief', 'Evidence review', 'Action handoff']],
  consultation: ['Marketplace consultation', 'Strategy workspace', ['Channel comparison', 'Margin assumptions', 'Launch priorities']],
  training: ['Seller training', 'Learning workspace', ['Console walkthrough', 'Practice exercise', 'Review checklist']],
  'amazon-account-management': ['Amazon operations', 'Seller workspace', ['Catalogue health', 'Account alerts', 'Campaign review'], 'amazon'],
  'flipkart-account-management': ['Flipkart operations', 'Seller workspace', ['Listing readiness', 'Event planning', 'Account review'], 'flipkart'],
  'quick-commerce-management': ['Quick-commerce review', 'Channel workspace', ['Location scope', 'Assortment review', 'Availability checks'], 'blinkit'],
  'services-hero': ['Marketplace services', 'Channel workspace', ['Seller onboarding', 'Catalogue management', 'Advertising and growth'], 'amazon'],
};
for (const guide of platformGuides) {
  const platform = guide.slug.replace('-account-management', '');
  configs[guide.slug] = [guide.name + ' support', 'Seller workspace', [guide.focus, 'Review inputs', 'Agree next actions'], platform === 'amazon-global' || platform === 'amazon-now' ? 'amazon' : platform];
}
for (const [key, [title, workspace, rows, platform]] of Object.entries(configs)) {
  let platformImage = '';
  if (platform) {
    try {
      const data = await encode(root + '/marketplace-' + platform + '-135w.webp');
      platformImage = `<rect x="684" y="109" width="142" height="58" rx="12" fill="white"/><image href="${data}" x="695" y="117" width="120" height="42" preserveAspectRatio="xMidYMid meet"/>`;
    } catch { /* Some platform variants share a parent brand. */ }
  }
  const lines = rows.map((row, i) => {
    const y = 213 + i * 94;
    const size = row.length > 30 ? 20 : 25;
    return `<rect x="150" y="${y}" width="676" height="75" rx="14" fill="#f2f5ef"/><circle cx="186" cy="${y + 37}" r="19" fill="#dce9be"/><text x="186" y="${y + 44}" text-anchor="middle" font-size="20" font-weight="700" fill="#103849">0${i + 1}</text><text x="220" y="${y + 45}" font-size="${size}" font-weight="600" fill="#103849">${escape(row)}</text>`;
  }).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="640" viewBox="0 0 960 640"><rect width="960" height="640" rx="24" fill="#e5eddf"/><rect x="56" y="40" width="848" height="510" rx="22" fill="#103849"/><rect x="76" y="92" width="808" height="438" rx="14" fill="white"/><circle cx="80" cy="66" r="6" fill="#96c32c"/><circle cx="100" cy="66" r="6" fill="#77a5ae"/><circle cx="120" cy="66" r="6" fill="#77a5ae"/><g font-family="Arial, sans-serif"><text x="150" y="143" font-size="30" font-weight="700" fill="#103849">${escape(title)}</text><text x="150" y="179" font-size="19" fill="#176781">${escape(workspace)} · Sample view</text>${platformImage}${lines}</g><image href="${logo}" x="56" y="568" width="190" height="54" preserveAspectRatio="xMidYMid meet"/></svg>`;
  await writeFile(output + '/' + key + '.svg', svg);
}








const featuredPlatforms = ['meesho', 'myntra', 'nykaa', 'blinkit', 'etsy', 'noon'];
const headerLogos = [];
for (const [index, platform] of featuredPlatforms.entries()) {
  const trimmed = await sharp(root + '/marketplace-' + platform + '-135w.webp').trim().png().toBuffer();
  const image = 'data:image/png;base64,' + trimmed.toString('base64');
  headerLogos.push(`<image href="${image}" x="${454 + index * 73}" y="99" width="68" height="39" preserveAspectRatio="xMidYMid meet"/>`);
}
const lowerLogos = [];
for (const [index, platform] of ['amazon', 'flipkart', 'walmart'].entries()) {
  const trimmed = await sharp(root + '/marketplace-' + platform + '-135w.webp').trim().png().toBuffer();
  const image = 'data:image/png;base64,' + trimmed.toString('base64');
  lowerLogos.push(`<image href="${image}" x="${500 + index * 119}" y="426" width="105" height="42" preserveAspectRatio="xMidYMid meet"/>`);
}
const services = ['Seller onboarding', 'Listings & catalogue', 'Account management', 'Advertising & SEO', 'Custom support', 'Consultation', 'Training'];
const serviceRows = services.map((service, index) => {
  const x = index < 4 ? 92 : 488;
  const y = 164 + (index < 4 ? index : index - 4) * 85;
  return `<rect x="${x}" y="${y}" width="380" height="70" rx="14" fill="#edf1e9"/><circle cx="${x + 30}" cy="${y + 35}" r="18" fill="#dce9be"/><text x="${x + 30}" y="${y + 41}" text-anchor="middle" font-size="17" font-weight="700" fill="#103849">0${index + 1}</text><text x="${x + 58}" y="${y + 44}" font-size="25" font-weight="700" fill="#103849">${escape(service)}</text>`;
}).join('');
const overview = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="640" viewBox="0 0 960 640"><rect width="960" height="640" rx="28" fill="#e5eddf"/><rect x="36" y="32" width="888" height="520" rx="24" fill="#103849"/><circle cx="62" cy="55" r="6" fill="#96c32c"/><circle cx="82" cy="55" r="6" fill="#77a5ae"/><circle cx="102" cy="55" r="6" fill="#77a5ae"/><rect x="56" y="76" width="848" height="458" rx="15" fill="white"/><g font-family="Arial,sans-serif"><text x="92" y="127" font-size="33" font-weight="700" fill="#103849">Marketplace services</text>${headerLogos.join('')}${serviceRows}${lowerLogos.join('')}<image href="${logo}" x="36" y="568" width="150" height="48" preserveAspectRatio="xMidYMid meet"/><text x="480" y="600" text-anchor="middle" font-size="24" font-weight="700" fill="#103849">Email: sales@goportals.co</text><text x="924" y="600" text-anchor="end" font-size="24" font-weight="700" fill="#176781">https://goportals.co/</text></g></svg>`;
await writeFile(output + '/services-overview.svg', overview);



