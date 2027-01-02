import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

const root = 'public/sites/goportals';
const folder = `${root}/ai-aplus`;
const sources = 'src/assets/ai-aplus';
const image = async (path, width, height) => {
  const buffer = await sharp(await readFile(path)).resize(width, height, { fit: 'cover' }).png().toBuffer();
  return `data:image/png;base64,${buffer.toString('base64')}`;
};
const logo = `data:image/png;base64,${(await sharp(await readFile(`${root}/logo-476w.webp`)).resize(180, 38, { fit: 'contain', background: '#ffffff' }).png().toBuffer()).toString('base64')}`;
const figures = [
  {
    file: 'figure-serving',
    label: 'SHOPPER QUESTIONS',
    title: ['Show how the', 'product is used'],
    detail: ['A serving photo gives context.', 'Keep the pack details clear.'],
    photo: 'chilli-dal',
    tag: 'Serving example',
    accent: '#e6ad23',
  },
  {
    file: 'figure-images',
    label: 'IMAGE PLANNING',
    title: ['Capture the', 'whole product'],
    detail: ['Pair an overview with a', 'close view of the texture.'],
    photo: 'chilli-bowl',
    detailPhoto: 'chilli-skin',
    tag: 'Product and detail',
    accent: '#72a83a',
  },
  {
    file: 'figure-overview',
    label: 'LISTING EXAMPLE',
    title: ['Start with a', 'clear overview'],
    detail: ['Show the product form.', 'Verify the pack size in text.'],
    photo: 'chilli-hero',
    tag: 'Product overview',
    accent: '#176781',
  },
  {
    file: 'figure-variants',
    label: 'PRODUCT VARIANTS',
    title: ['Explain each', 'variation'],
    detail: ['Whole pods and powder', 'need distinct descriptions.'],
    photo: 'chilli-powder',
    detailPhoto: 'chilli-skin',
    tag: 'Variant example',
    accent: '#db8739',
  },
];

for (const figure of figures) {
  const main = await image(`${sources}/${figure.photo}.webp`, 520, 410);
  const detail = figure.detailPhoto ? await image(`${sources}/${figure.detailPhoto}.webp`, 136, 136) : null;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="675" viewBox="0 0 1200 675">
  <defs>
    <linearGradient id="bg" x2="1" y2="1"><stop stop-color="#f0f5e8"/><stop offset="1" stop-color="#d2e7eb"/></linearGradient>
    <clipPath id="photo"><rect x="632" y="76" width="520" height="410" rx="22"/></clipPath>
    <clipPath id="detail"><rect x="1000" y="412" width="136" height="136" rx="16"/></clipPath>
  </defs>
  <rect width="1200" height="675" fill="url(#bg)"/>
  <circle cx="1110" cy="42" r="150" fill="${figure.accent}" opacity=".16"/>
  <path d="M0 570 Q310 510 620 598 T1200 550 V675 H0Z" fill="#103849"/>
  <g font-family="Arial, sans-serif">
    <rect x="48" y="34" width="164" height="46" rx="8" fill="#fff"/>
    <image x="58" y="40" width="144" height="34" xlink:href="${logo}" preserveAspectRatio="xMidYMid meet"/>
    <text x="48" y="145" fill="#176781" font-size="21" font-weight="700" letter-spacing="2">${figure.label}</text>
    ${figure.title.map((line, index) => `<text x="48" y="${221 + index * 64}" fill="#103849" font-size="54" font-weight="700">${line}</text>`).join('')}
    <rect x="48" y="324" width="66" height="5" rx="2" fill="${figure.accent}"/>
    ${figure.detail.map((line, index) => `<text x="48" y="${371 + index * 36}" fill="#344f5b" font-size="26">${line}</text>`).join('')}
    <rect x="625" y="69" width="534" height="430" rx="26" fill="#103849" opacity=".13"/>
    <image x="632" y="76" width="520" height="410" xlink:href="${main}" preserveAspectRatio="xMidYMid slice" clip-path="url(#photo)"/>
    ${detail ? `<rect x="994" y="406" width="148" height="148" rx="20" fill="#fff"/><image x="1000" y="412" width="136" height="136" xlink:href="${detail}" clip-path="url(#detail)"/>` : ''}
    <rect x="648" y="502" width="280" height="40" rx="8" fill="#fff"/>
    <text x="662" y="529" fill="#176781" font-size="20" font-weight="700">${figure.tag}</text>
    <text x="48" y="636" fill="#e2eeee" font-size="20">GoPortals · Seller guide</text>
    <text x="1152" y="636" text-anchor="end" fill="#cbe69a" font-size="19">https://goportals.co/</text>
  </g></svg>`;
  await sharp(Buffer.from(svg)).webp({ quality: 88 }).toFile(`${folder}/${figure.file}.webp`);
}
