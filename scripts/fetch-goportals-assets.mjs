import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import sources from './goportals-asset-sources.json' with { type: 'json' };

const origin = 'https://goportals.co/';
const output = new URL('../public/sites/goportals/', import.meta.url);
const userAgent = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

async function request(url) {
  let lastError;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(url, {
        headers: { 'User-Agent': userAgent },
        signal: AbortSignal.timeout(30000),
      });
      if (!response.ok) throw new Error(`${response.status}: ${url}`);
      return response;
    } catch (error) { lastError = error; }
  }
  throw lastError;
}

function identify(bytes) {
  if (bytes.subarray(0, 8).toString('hex') === '89504e470d0a1a0a') {
    return { type: 'image/png', width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
  }
  if (bytes[0] === 0xff && bytes[1] === 0xd8) return { type: 'image/jpeg' };
  if (bytes.subarray(0, 4).toString() === 'wOF2') return { type: 'font/woff2' };
  if (bytes.subarray(0, 1000).toString().includes('<svg')) return { type: 'image/svg+xml' };
  throw new Error('Unexpected asset bytes; refusing to save a possible HTML error page');
}

await mkdir(output, { recursive: true });
const assets = [];
const failures = [];

async function save(file, bytes, source, license, page) {
  const metadata = identify(bytes);
  const expected = { '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
  const extension = file.slice(file.lastIndexOf('.'));
  if (expected[extension] !== metadata.type) throw new Error(`MIME mismatch for ${file}: ${metadata.type}`);
  await writeFile(new URL(file, output), bytes);
  assets.push({ source, ...(page ? { page } : {}), ...(license ? { license } : {}), local: `/sites/goportals/${file}`, bytes: bytes.length, ...metadata, sha256: createHash('sha256').update(bytes).digest('hex') });
}

async function download(item) {
  try {
    const cached = await readFile(new URL(item.file, output)).catch(() => null);
    if (cached) {
      await save(item.file, cached, item.url, item.license, item.page);
      return;
    }
    const response = await request(item.url);
    await save(item.file, Buffer.from(await response.arrayBuffer()), item.url, item.license, item.page);
  } catch (error) {
    failures.push({ file: item.file, source: item.url, error: String(error) });
  }
}

// Four simultaneous downloads avoid flooding the source server.
const queue = [...sources];
await Promise.all(Array.from({ length: 4 }, async () => {
  while (queue.length) await download(queue.shift());
}));

// The template typography (Kanit and Roboto, OFL) is kept and served locally.
const fontCssUrl = 'https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600&family=Roboto:wght@400&display=swap';
const fontCss = await (await request(fontCssUrl)).text();
for (const block of fontCss.matchAll(/\/\* latin \*\/\s*(@font-face\s*\{[^}]+\})/g)) {
  const family = block[1].match(/font-family:\s*'([^']+)'/)?.[1];
  const weight = block[1].match(/font-weight:\s*([^;]+)/)?.[1];
  const url = block[1].match(/url\(([^)]+)\)/)?.[1];
  if (family && weight && url) {
    await download({ file: `${family.toLowerCase()}-${weight}.woff2`, url });
  }
}

assets.sort((a, b) => a.local.localeCompare(b.local));
await writeFile(new URL('../docs/research/goportals/assets.json', import.meta.url), JSON.stringify({
  source: origin,
  inspected: '2026-11-17',
  assets,
  failures,
}, null, 2) + '\n');
console.log(`Downloaded and validated ${assets.length} assets (${(assets.reduce((total, asset) => total + asset.bytes, 0) / 1024 / 1024).toFixed(1)} MB).`);
if (failures.length) {
  console.error(failures);
  process.exitCode = 1;
}
