import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';

const root = 'public/sites/goportals';
const embedded = async (file) => `data:image/png;base64,${(await sharp(await readFile(file)).png().toBuffer()).toString('base64')}`;
const [logo, skin, dal] = await Promise.all([
  embedded(`${root}/logo-476w.webp`),
  embedded('src/assets/ai-aplus/chilli-skin.webp'),
  embedded('src/assets/ai-aplus/chilli-dal.webp'),
]);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1440" height="900" viewBox="0 0 1440 900">
<defs>
  <linearGradient id="bg" x2="1" y2="1"><stop stop-color="#edf4e5"/><stop offset="1" stop-color="#c9e1e8"/></linearGradient>
  <clipPath id="main"><rect x="777" y="183" width="518" height="340" rx="18"/></clipPath>
  <clipPath id="detail"><rect x="777" y="551" width="140" height="140" rx="12"/></clipPath>
</defs>
<rect width="1440" height="900" fill="url(#bg)"/>
<circle cx="1250" cy="80" r="245" fill="#96c32c" opacity=".18"/>
<path d="M0 750 Q400 650 790 780 T1440 700 V900 H0Z" fill="#103849"/>
<rect x="64" y="50" width="230" height="66" rx="12" fill="#fff"/>
<image x="76" y="57" width="206" height="52" xlink:href="${logo}" preserveAspectRatio="xMidYMid meet"/>
<g font-family="Arial, sans-serif">
  <text x="64" y="204" font-size="24" font-weight="700" letter-spacing="3" fill="#176781">LISTING DESIGN</text>
  <text x="64" y="298" font-size="64" font-weight="700" fill="#103849">Build a clearer</text>
  <text x="64" y="372" font-size="64" font-weight="700" fill="#103849">product story</text>
  <g fill="#fff" stroke="#b8d4dc" stroke-width="2">
    <rect x="64" y="440" width="182" height="138" rx="18"/>
    <rect x="276" y="440" width="182" height="138" rx="18"/>
    <rect x="488" y="440" width="182" height="138" rx="18"/>
  </g>
  <g font-size="23" font-weight="700" fill="#103849" text-anchor="middle">
    <text x="155" y="540">Facts</text><text x="367" y="540">Images</text><text x="579" y="540">Answers</text>
  </g>
  <g stroke="#176781" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M137 481 l13 13 26 -28"/>
    <rect x="344" y="462" width="46" height="34" rx="4"/><path d="m347 490 13 -14 12 12 8 -8 8 10"/>
    <path d="M563 470 h32 v22 h-18 l-11 9 v-9 h-3Z"/>
    <path d="M251 508 h19 m-7 -7 7 7 -7 7 M463 508 h19 m-7 -7 7 7 -7 7"/>
  </g>
  <rect x="744" y="130" width="582" height="604" rx="28" fill="#103849" opacity=".12"/>
  <rect x="735" y="120" width="582" height="604" rx="28" fill="#fff"/>
  <text x="777" y="160" font-size="22" font-weight="700" fill="#103849">Product detail preview</text>
  <image x="777" y="183" width="518" height="340" xlink:href="${dal}" preserveAspectRatio="xMidYMid slice" clip-path="url(#main)"/>
  <image x="777" y="551" width="140" height="140" xlink:href="${skin}" preserveAspectRatio="xMidYMid slice" clip-path="url(#detail)"/>
  <text x="942" y="589" font-size="22" font-weight="700" fill="#103849">Detail view</text>
  <path d="M942 613 h300 M942 636 h246 M942 659 h190" stroke="#b8d4dc" stroke-width="9" stroke-linecap="round"/>
  <text x="64" y="843" font-size="24" fill="#e2eeee">sales@goportals.co  ·  +91 85050 27350</text>
  <text x="1375" y="843" text-anchor="end" font-size="23" font-weight="700" fill="#cbe69a">https://goportals.co/</text>
</g></svg>`;
await writeFile(`${root}/ai-aplus/cover.svg`, svg);
for (const width of [480, 960, 1440]) {
  await sharp(Buffer.from(svg)).resize({ width }).webp({ quality: 90 }).toFile(`${root}/ai-aplus/cover-${width}.webp`);
}
