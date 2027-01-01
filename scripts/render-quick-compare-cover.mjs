import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';

const directory = 'public/sites/goportals';
const logo = async (name) => {
  const buffer = await sharp(`${directory}/${name}`).trim({ background: '#ffffff', threshold: 12 }).resize({ width: 300, height: 90, fit: 'inside' }).png().toBuffer();
  return `data:image/png;base64,${buffer.toString('base64')}`;
};
const [go, blinkit, instamart, minutes] = await Promise.all([
  logo('logo-476w.webp'), logo('marketplace-blinkit-300w.webp'),
  logo('marketplace-instamart-300w.webp'), logo('marketplace-flipkart-minutes-300w.webp'),
]);
const cards = [
  { logo: blinkit, title: 'Blinkit', label: 'Everyday demand', color: '#f8d84b', x: 70 },
  { logo: instamart, title: 'Instamart', label: 'Category fit', color: '#ffad63', x: 510 },
  { logo: minutes, title: 'Flipkart Minutes', label: 'City coverage', color: '#a8d952', x: 950 },
];
const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1440" height="810" viewBox="0 0 1440 810">
<defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#103849"/><stop offset="1" stop-color="#176781"/></linearGradient><pattern id="dots" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="2" fill="#cde6d3" opacity=".18"/></pattern></defs>
<rect width="1440" height="810" fill="url(#bg)"/><rect width="1440" height="810" fill="url(#dots)"/>
<path d="M0 705 Q330 620 720 720 T1440 660" fill="none" stroke="#96c32c" stroke-width="3" opacity=".45"/>
<rect x="70" y="42" width="200" height="56" rx="10" fill="#f5f6ef"/><image x="82" y="48" width="176" height="44" xlink:href="${go}" preserveAspectRatio="xMidYMid meet"/>
<g font-family="Arial, sans-serif"><text x="70" y="162" fill="#c9e893" font-size="23" font-weight="700" letter-spacing="3">QUICK COMMERCE GUIDE</text>
<text x="70" y="235" fill="#fff" font-size="60" font-weight="700">Blinkit vs Swiggy Instamart</text>
<text x="70" y="305" fill="#fff" font-size="60" font-weight="700">vs Flipkart Minutes</text>
<text x="70" y="360" fill="#d8e9ec" font-size="30">Which is best for your category and city?</text>
${cards.map(({ logo: mark, label, color, x }) => `<g><rect x="${x}" y="405" width="400" height="265" rx="24" fill="#f8faf5"/><path d="M${x + 24} 405 h352 q24 0 24 24 v8 h-400 v-8 q0 -24 24 -24" fill="${color}"/><image x="${x + 42}" y="455" width="316" height="110" xlink:href="${mark}" preserveAspectRatio="xMidYMid meet"/><path d="M${x + 35} 585 h330" stroke="#d1ddd5"/><text x="${x + 200}" y="630" text-anchor="middle" fill="#103849" font-size="25" font-weight="700">${label}</text></g>`).join('')}
<text x="70" y="762" fill="#d8e9ec" font-size="21">sales@goportals.co  ·  +91 85050 27350</text><text x="1370" y="762" text-anchor="end" fill="#c9e893" font-size="20" font-weight="700">https://goportals.co/</text></g></svg>`;
await writeFile(`${directory}/blog-quick-compare-cover.svg`, svg);
for (const width of [480, 960, 1440]) {
  await sharp(Buffer.from(svg)).resize({ width }).webp({ quality: 90 }).toFile(`${directory}/blog-quick-compare-cover-${width}.webp`);
}
