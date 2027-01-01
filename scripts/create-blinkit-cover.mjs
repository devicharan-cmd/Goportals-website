import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';

const directory = 'public/sites/goportals';
const logo = await sharp(`${directory}/logo-476w.webp`).resize({ width: 310 }).png().toBuffer();
const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1440" height="900" viewBox="0 0 1440 900">
  <defs>
    <linearGradient id="paper" x2="1" y2="1"><stop stop-color="#f4f6eb"/><stop offset="1" stop-color="#dfe9d8"/></linearGradient>
    <linearGradient id="panel" x2="1" y2="1"><stop stop-color="#123e4c"/><stop offset="1" stop-color="#176781"/></linearGradient>
  </defs>
  <rect width="1440" height="900" fill="url(#paper)"/>
  <path d="M870 0H1440V900H685Z" fill="#96c32c"/>
  <path d="M895 0H1440V900H710Z" fill="url(#panel)"/>
  <image x="66" y="52" width="310" height="62" xlink:href="data:image/png;base64,${logo.toString('base64')}" preserveAspectRatio="xMinYMin meet"/>
  <g font-family="Arial, sans-serif">
    <rect x="66" y="180" width="245" height="43" rx="21" fill="#dce9bc"/>
    <text x="88" y="209" font-size="20" font-weight="700" letter-spacing="2" fill="#34530e">QUICK COMMERCE</text>
    <g font-weight="800" fill="#103849">
      <text x="62" y="340" font-size="84">Blinkit Seller</text>
      <text x="62" y="437" font-size="84">Onboarding</text>
    </g>
    <text x="66" y="510" font-size="32" font-weight="600" fill="#176781">Step-by-step guide</text>
    <path d="M66 560H590" stroke="#96c32c" stroke-width="5"/>
    <text x="66" y="621" font-size="26" fill="#34515c">Documents, barcodes &amp; going live</text>
    <text x="66" y="806" font-size="23" font-weight="700" fill="#176781">GoPortals  /  Seller guides</text>
    <g transform="translate(900 160)">
      <rect width="465" height="566" rx="30" fill="#f9faf4"/>
      <text x="36" y="58" font-size="25" font-weight="700" fill="#103849">Onboarding checklist</text>
      <path d="M36 80H429" stroke="#cedac9" stroke-width="2"/>
      <g font-size="24" font-weight="700" fill="#103849">
        <rect x="30" y="108" width="405" height="114" rx="16" fill="#e7efdb"/>
        <rect x="30" y="240" width="405" height="114" rx="16" fill="#e7efdb"/>
        <rect x="30" y="372" width="405" height="114" rx="16" fill="#e7efdb"/>
        <text x="100" y="153">Prepare documents</text><text x="100" y="285">Check product labels</text><text x="100" y="417">Submit for review</text>
      </g>
      <g font-size="18" fill="#42616b">
        <text x="100" y="184">Business and tax details</text><text x="100" y="316">Pack sizes and barcodes</text><text x="100" y="448">Catalogue and stock</text>
      </g>
      <g fill="#96c32c">
        <circle cx="62" cy="160" r="19"/><circle cx="62" cy="292" r="19"/><circle cx="62" cy="424" r="19"/>
      </g>
      <g stroke="#103849" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="m53 160 6 6 12-14"/><path d="m53 292 6 6 12-14"/><path d="m53 424 6 6 12-14"/>
      </g>
      <path d="M36 521H280" stroke="#c7d6bd" stroke-width="6" stroke-linecap="round"/>
      <circle cx="420" cy="523" r="10" fill="#96c32c"/>
    </g>
  </g>
</svg>`;

await writeFile(`${directory}/blog-blinkit-onboarding-cover.svg`, svg);
await Promise.all([480, 960, 1440].map(width =>
  sharp(Buffer.from(svg)).resize(width, Math.round(width * 0.625)).webp({ quality: 88 })
    .toFile(`${directory}/blog-blinkit-onboarding-cover-${width}.webp`)
));
