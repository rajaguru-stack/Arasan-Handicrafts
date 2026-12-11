#!/usr/bin/env node
/**
 * Scans `public/images/site/` for predefined editorial image slots,
 * optionally optimises existing images to WebP in `public/generated/site/`
 * using `sharp` (never upscaling past original dimensions), and writes
 * `src/app/data/site-images.generated.ts`.
 *
 * Usage:
 *   node scripts/generate-site-images.mjs
 *   node scripts/generate-site-images.mjs --watch
 */

import fs from 'node:fs/promises';
import { existsSync, watch as fsWatch } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const SITE_IMAGES_DIR = path.join(ROOT_DIR, 'public', 'images', 'site');
const GENERATED_DIR = path.join(ROOT_DIR, 'public', 'generated', 'site');
const OUTPUT_TS_PATH = path.join(ROOT_DIR, 'src', 'app', 'data', 'site-images.generated.ts');

const SLOTS = [
  {
    key: 'hero',
    baseName: 'hero',
    defaultWidth: 641,
    defaultHeight: 960,
    maxWidth: 1200,
    responsiveWidths: [480, 800, 1200],
  },
  { key: 'about-fabric', baseName: 'about-fabric', defaultWidth: 1400, defaultHeight: 900, maxWidth: 1400 },
  { key: 'about-story', baseName: 'about-story', defaultWidth: 1400, defaultHeight: 900, maxWidth: 1400 },
  { key: 'craft-temple-umbrellas', baseName: 'craft-temple-umbrellas', defaultWidth: 900, defaultHeight: 700, maxWidth: 900 },
  { key: 'craft-chariot-decorations', baseName: 'craft-chariot-decorations', defaultWidth: 900, defaultHeight: 700, maxWidth: 900 },
  { key: 'craft-fur-velvet-fabrics', baseName: 'craft-fur-velvet-fabrics', defaultWidth: 900, defaultHeight: 700, maxWidth: 900 },
  { key: 'craft-decorative-materials', baseName: 'craft-decorative-materials', defaultWidth: 900, defaultHeight: 700, maxWidth: 900 },
  { key: 'cta-gopuram', baseName: 'cta-gopuram', defaultWidth: 1200, defaultHeight: 600, maxWidth: 1200 },
];

const EXTS = ['.jpeg', '.jpg', '.png', '.webp', '.avif'];

let sharpModule = null;
let sharpChecked = false;

async function getSharp() {
  if (sharpChecked) return sharpModule;
  sharpChecked = true;
  try {
    const mod = await import('sharp');
    sharpModule = mod.default ?? mod;
    sharpModule.cache(false);
  } catch {
    sharpModule = null;
  }
  return sharpModule;
}

async function findSlotFile(baseName) {
  for (const ext of EXTS) {
    const candidate = path.join(SITE_IMAGES_DIR, `${baseName}${ext}`);
    if (existsSync(candidate)) {
      return { filePath: candidate, fileName: `${baseName}${ext}` };
    }
  }
  return null;
}

async function writeWebpIfNeeded(sharp, srcPath, outPath, targetWidth, srcMtimeMs) {
  let needsBuild = true;
  if (existsSync(outPath)) {
    const outStat = await fs.stat(outPath);
    if (outStat.mtimeMs >= srcMtimeMs) needsBuild = false;
  }

  if (needsBuild) {
    const buf = await sharp(srcPath)
      .rotate()
      .resize({ width: targetWidth, withoutEnlargement: true })
      .webp({ quality: 84 })
      .toBuffer();
    await fs.writeFile(outPath, buf);
  }

  const outMeta = await sharp(await fs.readFile(outPath)).metadata();
  return {
    width: outMeta.width || targetWidth,
    height: outMeta.height || targetWidth,
  };
}

export async function generateSiteImages() {
  await fs.mkdir(SITE_IMAGES_DIR, { recursive: true });
  await fs.mkdir(path.dirname(OUTPUT_TS_PATH), { recursive: true });

  const sharp = await getSharp();
  const map = {};
  const activeGenerated = new Set();

  for (const slot of SLOTS) {
    const found = await findSlotFile(slot.baseName);
    if (!found) {
      map[slot.key] = {
        exists: false,
        width: slot.defaultWidth,
        height: slot.defaultHeight,
      };
      continue;
    }

    const originalUrl = `/images/site/${found.fileName}`;
    let webpUrl = originalUrl;
    let width = slot.defaultWidth;
    let height = slot.defaultHeight;
    const variants = [];

    if (sharp) {
      try {
        await fs.mkdir(GENERATED_DIR, { recursive: true });
        const srcStat = await fs.stat(found.filePath);
        const srcBuf = await fs.readFile(found.filePath);
        const meta = await sharp(srcBuf).rotate().metadata();
        const origWidth = meta.width || slot.defaultWidth;
        const origHeight = meta.height || slot.defaultHeight;

        if (Array.isArray(slot.responsiveWidths)) {
          const targetWidths = new Set();
          for (const rw of slot.responsiveWidths) {
            targetWidths.add(Math.min(rw, origWidth));
          }
          for (const tw of Array.from(targetWidths).sort((a, b) => a - b)) {
            const vName = `${slot.baseName}-${tw}.webp`;
            const vPath = path.join(GENERATED_DIR, vName);
            const vMeta = await writeWebpIfNeeded(sharp, srcBuf, vPath, tw, srcStat.mtimeMs);
            variants.push({ url: `/generated/site/${vName}`, width: vMeta.width });
            activeGenerated.add(vPath);
            width = vMeta.width;
            height = vMeta.height;
            webpUrl = `/generated/site/${vName}`;
          }
        } else {
          const outName = `${slot.baseName}.webp`;
          const outPath = path.join(GENERATED_DIR, outName);
          const mainWidth = Math.min(slot.maxWidth, origWidth);
          const mainMeta = await writeWebpIfNeeded(sharp, srcBuf, outPath, mainWidth, srcStat.mtimeMs);

          width = mainMeta.width || origWidth;
          height = mainMeta.height || origHeight;
          webpUrl = `/generated/site/${outName}`;
          activeGenerated.add(outPath);
        }
      } catch (err) {
        console.warn(`[site-images] Sharp fallback for ${found.fileName}: ${err.message}`);
      }
    }

    map[slot.key] = {
      exists: true,
      webpUrl,
      fallbackUrl: originalUrl,
      width,
      height,
      ...(variants.length > 0 ? { variants } : {}),
    };
  }

  if (existsSync(GENERATED_DIR)) {
    const existing = await fs.readdir(GENERATED_DIR, { withFileTypes: true });
    for (const entry of existing) {
      const full = path.join(GENERATED_DIR, entry.name);
      if (entry.isFile() && !activeGenerated.has(full)) {
        try {
          await fs.unlink(full);
        } catch {
          // Ignore transient Windows file locks on stale assets
        }
      }
    }
  }

  const ts = `// AUTO-GENERATED FILE — DO NOT EDIT BY HAND.
// Generated by scripts/generate-site-images.mjs from public/images/site/.

export type SiteImageSlot =
  | 'hero'
  | 'about-fabric'
  | 'about-story'
  | 'craft-temple-umbrellas'
  | 'craft-chariot-decorations'
  | 'craft-fur-velvet-fabrics'
  | 'craft-decorative-materials'
  | 'cta-gopuram';

export interface SiteImageVariant {
  readonly url: string;
  readonly width: number;
}

export interface SiteImageEntry {
  readonly exists: boolean;
  readonly webpUrl?: string;
  readonly fallbackUrl?: string;
  readonly width: number;
  readonly height: number;
  readonly variants?: readonly SiteImageVariant[];
}

export const SITE_IMAGES: Record<SiteImageSlot, SiteImageEntry> = ${JSON.stringify(map, null, 2)};
`;

  await fs.writeFile(OUTPUT_TS_PATH, ts, 'utf8');
  const activeCount = Object.values(map).filter((v) => v.exists).length;
  console.log(`[site-images] Mapped ${activeCount}/${SLOTS.length} slot photo(s) -> src/app/data/site-images.generated.ts`);
}

await generateSiteImages();

if (process.argv.includes('--watch')) {
  console.log(`[site-images] Watching ${SITE_IMAGES_DIR} for changes...`);
  let timer = null;
  const trigger = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      generateSiteImages().catch((err) => console.error('[site-images] Error:', err));
    }, 250);
  };
  try {
    fsWatch(SITE_IMAGES_DIR, { recursive: true }, trigger);
  } catch {
    fsWatch(SITE_IMAGES_DIR, trigger);
  }
}
