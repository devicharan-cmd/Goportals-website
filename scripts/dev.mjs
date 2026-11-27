import { existsSync } from 'node:fs';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const astroCli = fileURLToPath(new URL('../node_modules/astro/bin/astro.mjs', import.meta.url));
const wasiPackages = [
  '@bruits/satteri-wasm32-wasi@0.11.7',
  '@astrojs/compiler-binding-wasm32-wasi@0.5.3',
];
const wasiPackagePaths = wasiPackages.map((specifier) => {
  const packageName = specifier.slice(0, specifier.lastIndexOf('@'));
  return new URL(`node_modules/${packageName}/package.json`, root);
});

if (process.platform === 'win32' && wasiPackagePaths.some((path) => !existsSync(path))) {
  const npmCli = process.env.npm_execpath;
  if (!npmCli) {
    console.error('Run this command through npm so the Windows WASI fallback can be installed.');
    process.exit(1);
  }

  const install = spawnSync(process.execPath, [
    npmCli,
    'install',
    '--force',
    '--no-save',
    '--package-lock=false',
    ...wasiPackages,
  ], { cwd: fileURLToPath(root), stdio: 'inherit' });

  if (install.status !== 0) process.exit(install.status ?? 1);
}

const env = { ...process.env };
if (process.platform === 'win32') env.NAPI_RS_FORCE_WASI = 'true';

const server = spawn(process.execPath, [astroCli, 'dev', ...process.argv.slice(2)], {
  cwd: fileURLToPath(root),
  env,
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
