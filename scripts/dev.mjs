import { spawn } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const astroCli = fileURLToPath(new URL('../node_modules/astro/bin/astro.mjs', import.meta.url));

async function existingDevUrl() {
  try {
    const lock = JSON.parse(await readFile(new URL('../.astro/dev.json', import.meta.url), 'utf8'));
    if (typeof lock.url !== 'string' || !/^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(lock.url)) return null;
    const response = await fetch(lock.url, { signal: AbortSignal.timeout(2000) });
    return response.ok ? lock.url : null;
  } catch {
    return null;
  }
}

const runningUrl = process.argv.length === 2 ? await existingDevUrl() : null;
if (runningUrl) {
  console.log(`Restarting the GoPortals dev server at ${runningUrl}/ in this terminal.`);
}
startDevServer(runningUrl ? ['--force'] : []);

function startDevServer(extraArgs) {
  const server = spawn(process.execPath, [astroCli, 'dev', ...extraArgs, ...process.argv.slice(2)], {
    cwd: fileURLToPath(root),
    stdio: 'inherit',
  });

  server.on('error', (error) => {
    console.error(error);
    process.exitCode = 1;
  });
  server.on('exit', (code, signal) => {
    if (signal) process.kill(process.pid, signal);
    else process.exitCode = code ?? 1;
  });
}
