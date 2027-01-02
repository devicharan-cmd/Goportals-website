import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';

const root = 'public/sites/goportals';
const embedded = async (file) => `data:image/png;base64,${(await sharp(await readFile(`${root}/${file}`)).png().toBuffer()).toString('base64')}`;
const [logo, skin, dal, powder] = await Promise.all([
  embedded('logo-476w.webp'), embedded('ai-aplus/chilli-skin.webp'),
  embedded('ai-aplus/chilli-dal.webp'), embedded('ai-aplus/chilli-powder.webp'),
]);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1440" height="900" viewBox="0 0 1440 900">
<defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#103849"/><stop offset="1" stop-color="#176781"/></linearGradient><clipPath id="main"><rect x="775" y="132" width="580" height="520" rx="28"/></clipPath><clipPath id="one"><rect x="805" y="560" width="200" height="200" rx="20"/></clipPath><clipPath id="two"><rect x="1020" y="560" width="200" height="200" rx="20"/></clipPath></defs>
<rect width="1440" height="900" fill="url(#bg)"/><path d="M0 755 Q400 680 790 800 T1440 730" stroke="#96c32c" stroke-width="3" fill="none" opacity=".6"/>
<rect x="65" y="50" width="230" height="66" rx="12" fill="#f5f6ef"/><image x="77" y="57" width="206" height="52" xlink:href="${logo}" preserveAspectRatio="xMidYMid meet"/>
<g font-family="Arial, sans-serif"><text x="65" y="205" fill="#cbe69a" font-size="25" font-weight="700" letter-spacing="3">MARKETPLACE LISTING GUIDE</text>
<text x="65" y="305" fill="#fff" font-size="72" font-weight="700">AI A+ Content</text><text x="65" y="389" fill="#fff" font-size="60" font-weight="700">for Amazon</text><text x="65" y="463" fill="#fff" font-size="60" font-weight="700">and Flipkart</text>
<text x="65" y="540" fill="#d9e9ea" font-size="30">Product stories, image planning</text><text x="65" y="582" fill="#d9e9ea" font-size="30">and practical AI prompts</text>
<rect x="775" y="132" width="580" height="520" rx="28" fill="#e6efdd"/><image x="775" y="132" width="580" height="520" xlink:href="${dal}" preserveAspectRatio="xMidYMid slice" clip-path="url(#main)"/>
<rect x="805" y="560" width="200" height="200" rx="20" fill="#fff"/><image x="805" y="560" width="200" height="200" xlink:href="${skin}" preserveAspectRatio="xMidYMid slice" clip-path="url(#one)"/>
<rect x="1020" y="560" width="200" height="200" rx="20" fill="#fff"/><image x="1020" y="560" width="200" height="200" xlink:href="${powder}" preserveAspectRatio="xMidYMid slice" clip-path="url(#two)"/>
<text x="65" y="843" fill="#d9e9ea" font-size="24">sales@goportals.co  ·  +91 85050 27350</text><text x="1375" y="843" text-anchor="end" fill="#cbe69a" font-size="23" font-weight="700">https://goportals.co/</text></g></svg>`;
await writeFile(`${root}/ai-aplus/cover.svg`, svg);
for (const width of [480, 960, 1440]) {
  await sharp(Buffer.from(svg)).resize({ width }).webp({ quality: 90 }).toFile(`${root}/ai-aplus/cover-${width}.webp`);
}
