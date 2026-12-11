#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const NG_JS = path.join(ROOT, 'node_modules', '@angular', 'cli', 'bin', 'ng.js');
const require = createRequire(path.join(ROOT, 'package.json'));

function canLoadRolldown() {
  try {
    require('rolldown');
    return true;
  } catch {
    return false;
  }
}

const extraEnv = {};
if (!canLoadRolldown()) {
  console.warn(
    '[build] Native rolldown binding unavailable in this environment; building with NG_BUILD_OPTIMIZE_CHUNKS=0.'
  );
  extraEnv.NG_BUILD_OPTIMIZE_CHUNKS = '0';
}

const res = spawnSync(process.execPath, [NG_JS, 'build'], {
  cwd: ROOT,
  stdio: 'inherit',
  shell: false,
  env: { ...process.env, ...extraEnv },
});

process.exit(res.status ?? 1);
