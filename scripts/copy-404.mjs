#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const BROWSER_DIST = path.join(ROOT, 'dist', 'arasan-handicrafts', 'browser');
const INDEX_HTML = path.join(BROWSER_DIST, 'index.html');
const FALLBACK_404 = path.join(BROWSER_DIST, '404.html');

if (existsSync(INDEX_HTML)) {
  await fs.copyFile(INDEX_HTML, FALLBACK_404);
  console.log('[static-build] Copied index.html -> dist/arasan-handicrafts/browser/404.html');
} else {
  console.warn('[static-build] Warning: index.html not found at', INDEX_HTML);
}
