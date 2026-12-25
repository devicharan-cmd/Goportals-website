import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';

const base = 'public/sites/goportals/blog-amazon-deal-fees-';
const overlay = Buffer.from(`<svg width="1440" height="900" xmlns="http://www.w3.org/2000/svg">
  <rect x="24" y="24" width="385" height="94" fill="#e9f1e9"/>
  <path d="M24 24H345L99 118H24Z" fill="#d8e6d8"/>
  <rect x="24" y="202" width="540" height="238" fill="#e9f1e9"/>
  <g font-family="Arial,sans-serif" font-weight="700" fill="#103849">
    <text x="44" y="257" font-size="48" fill="#925000">Amazon.in</text>
    <text x="44" y="345" font-size="82" fill="#233342">Deal Fees</text>
    <text x="44" y="415" font-size="32" fill="#233342">Rates, Examples &amp; Seller Tips</text>
  </g>
  <rect x="24" y="530" width="540" height="202" fill="#e9f1e9"/>
  <g font-family="Arial,sans-serif" font-weight="700" fill="#103849">
    <text x="44" y="575" font-size="30" fill="#925000">Contact</text>
    <text x="44" y="624" font-size="40">sales@goportals.co</text>
    <text x="44" y="687" font-size="40">+91 85050 27350</text>
  </g>
</svg>`);
const source = await readFile(base + '1440.webp');
const logo = await sharp('public/sites/goportals/logo.png').resize({ width: 350 }).png().toBuffer();
const master = await sharp(source).composite([{ input: overlay }, { input: logo, left: 42, top: 36 }]).webp({ quality: 95 }).toBuffer();
await writeFile(base + '1440.webp', master);
for (const width of [480, 960]) {
  const resized = await sharp(master).resize({ width }).webp({ quality: 92 }).toBuffer();
  await writeFile(base + width + '.webp', resized);
}
