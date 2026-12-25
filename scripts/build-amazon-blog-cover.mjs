import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';

const directory = 'public/sites/goportals/';
const base = directory + 'blog-amazon-deal-fees-';
const source = process.argv.includes('--original')
  ? execFileSync('git', ['show', 'HEAD:' + base + '1440.webp'], { maxBuffer: 10_000_000 })
  : await readFile(base + '1440.webp');
const artwork = await sharp(source)
  .extract({ left: 550, top: 0, width: 890, height: 900 })
  .jpeg({ quality: 98, chromaSubsampling: '4:4:4' }).toBuffer();
const logo = await sharp(directory + 'logo.png').png().toBuffer();
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="900" viewBox="0 0 1440 900">
  <rect width="1440" height="900" fill="#e5eee6"/>
  <image x="550" y="0" width="890" height="900" href="data:image/jpeg;base64,${artwork.toString('base64')}"/>
  <path d="M0 0H796L556 900H0Z" fill="#e5eee6"/>
  <path d="M0 0H405L0 155Z M0 785L300 900H0Z" fill="#d7e5d8"/>
  <path d="M796 0H814L574 900H556Z" fill="#96c32c"/>
  <image x="42" y="36" width="350" height="66" href="data:image/png;base64,${logo.toString('base64')}"/>
  <g font-family="Arial, Helvetica, sans-serif" font-weight="700" fill="#233342">
    <text x="44" y="257" font-size="48" fill="#925000">Amazon.in</text>
    <text x="44" y="345" font-size="82">Deal Fees</text>
    <text x="44" y="415" font-size="32">Rates, Examples &amp; Seller Tips</text>
    <text x="44" y="575" font-size="30" fill="#925000">Contact</text>
    <text x="44" y="624" font-size="40" fill="#103849">sales@goportals.co</text>
    <text x="44" y="687" font-size="40" fill="#103849">+91 85050 27350</text>
  </g>
</svg>`;
await writeFile(base + 'cover.svg', svg);
for (const width of [480, 960, 1440]) {
  const image = await sharp(Buffer.from(svg), { density: 144 })
    .resize({ width }).webp({ quality: 96, effort: 6 }).toBuffer();
  await writeFile(base + width + '.webp', image);
}
