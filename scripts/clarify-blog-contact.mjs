import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';

const base = 'public/sites/goportals/blog-amazon-deal-fees-';
const overlay = Buffer.from(`<svg width="1440" height="900" xmlns="http://www.w3.org/2000/svg">
  <rect x="24" y="530" width="540" height="202" fill="#e9f1e9"/>
  <g font-family="Arial,sans-serif" font-weight="700" fill="#103849">
    <text x="44" y="575" font-size="30" fill="#925000">Email</text>
    <text x="44" y="624" font-size="40">sales@goportals.co</text>
    <text x="44" y="687" font-size="40">+91 85050 27350</text>
  </g>
</svg>`);
const source = await readFile(base + '1440.webp');
const master = await sharp(source).composite([{ input: overlay }]).webp({ quality: 95 }).toBuffer();
await writeFile(base + '1440.webp', master);
for (const width of [480, 960]) {
  const resized = await sharp(master).resize({ width }).webp({ quality: 92 }).toBuffer();
  await writeFile(base + width + '.webp', resized);
}
