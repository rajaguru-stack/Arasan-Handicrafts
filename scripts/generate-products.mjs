#!/usr/bin/env node
/**
 * Scans `public/products/` recursively, optionally optimises images into
 * `public/generated/products/` using `sharp`, and writes
 * `src/app/data/products.generated.ts`.
 *
 * Usage:
 *   node scripts/generate-products.mjs
 *   node scripts/generate-products.mjs --watch
 */

import fs from 'node:fs/promises';
import { watch as fsWatch, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const PRODUCTS_DIR = path.join(ROOT_DIR, 'public', 'products');
const GENERATED_IMAGES_DIR = path.join(ROOT_DIR, 'public', 'generated', 'products');
const OUTPUT_TS_PATH = path.join(ROOT_DIR, 'src', 'app', 'data', 'products.generated.ts');
const META_PATH = path.join(PRODUCTS_DIR, 'products.meta.json');

const SUPPORTED_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);
const THUMB_WIDTH = 600;
const LARGE_WIDTH = 1400;

let sharpModule = null;
let sharpChecked = false;

async function getSharp() {
  if (sharpChecked) return sharpModule;
  sharpChecked = true;
  try {
    const mod = await import('sharp');
    sharpModule = mod.default ?? mod;
  } catch {
    sharpModule = null;
  }
  return sharpModule;
}

function toTitleCase(text) {
  const normalized = text.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();
  return normalized
    .split(' ')
    .filter(Boolean)
    .map((word) => {
      // Only capitalise ASCII Latin letters so Tamil & Unicode combining signs stay intact.
      if (/^[a-z]/.test(word)) {
        return word[0].toUpperCase() + word.slice(1);
      }
      return word;
    })
    .join(' ');
}

function isGenericCaptureName(name) {
  return /^(whatsapp\s+(image|img|photo)\b|(img|pxl|dsc|vid)\s*\d+|screenshot\b)/i.test(
    name.trim()
  );
}

/**
 * Derive numeric sort order and clean Title Case display name from a filename.
 * Example: "03-brass_diya-lamp.jpg" -> { sortOrder: 3, name: "Brass Diya Lamp" }
 */
function parseFilename(fileName) {
  const ext = path.extname(fileName);
  let base = fileName.slice(0, fileName.length - ext.length);

  let sortOrder = Number.POSITIVE_INFINITY;
  const prefixMatch = base.match(/^(\d+)\s*[-_.\s]+(.*)$/);
  if (prefixMatch) {
    sortOrder = Number.parseInt(prefixMatch[1], 10);
    base = prefixMatch[2];
  } else if (/^\d+$/.test(base)) {
    sortOrder = Number.parseInt(base, 10);
  }

  const titleCased = toTitleCase(base);

  return {
    sortOrder,
    name: titleCased || base || 'Handcrafted Piece',
    isGeneric: isGenericCaptureName(titleCased),
  };
}

function toUrlPath(relPath) {
  return '/' + relPath.split(path.sep).join('/');
}

function makeSlug(relPath) {
  const noExt = relPath.slice(0, relPath.length - path.extname(relPath).length);
  return noExt
    .toLowerCase()
    .replace(/[\\/]+/g, '-')
    .replace(/\s+/g, '-')
    .replace(/[^\p{L}\p{N}-]+/gu, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '') || 'item';
}

async function readMetadata() {
  if (!existsSync(META_PATH)) return {};
  try {
    const raw = await fs.readFile(META_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch (err) {
    console.warn(`[products] Warning: could not parse ${META_PATH}: ${err.message}`);
    return {};
  }
}

async function walkProducts(dir, relBase = '') {
  if (!existsSync(dir)) return [];
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const results = [];

  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const fullPath = path.join(dir, entry.name);
    const relPath = relBase ? path.join(relBase, entry.name) : entry.name;

    if (entry.isDirectory()) {
      const nested = await walkProducts(fullPath, relPath);
      results.push(...nested);
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (SUPPORTED_EXTS.has(ext)) {
        results.push({ fullPath, relPath, fileName: entry.name });
      }
    }
  }
  return results;
}

async function ensureOptimisedImages(sharp, fullPath, relPath) {
  const originalUrl = toUrlPath(path.join('products', relPath));
  const fallbackResult = {
    thumbUrl: originalUrl,
    imageUrl: originalUrl,
    fallbackUrl: originalUrl,
    width: 800,
    height: 800,
  };

  if (!sharp) {
    return fallbackResult;
  }

  try {
    const srcStat = await fs.stat(fullPath);
    const relNoExt = relPath.slice(0, relPath.length - path.extname(relPath).length);
    const thumbRel = `${relNoExt}-thumb.webp`;
    const largeRel = `${relNoExt}-large.webp`;
    const thumbDest = path.join(GENERATED_IMAGES_DIR, thumbRel);
    const largeDest = path.join(GENERATED_IMAGES_DIR, largeRel);

    await fs.mkdir(path.dirname(thumbDest), { recursive: true });

    const meta = await sharp(fullPath).rotate().metadata();
    const srcWidth = meta.width || 800;
    const srcHeight = meta.height || 800;

    let needThumb = true;
    if (existsSync(thumbDest)) {
      const destStat = await fs.stat(thumbDest);
      if (destStat.mtimeMs >= srcStat.mtimeMs) needThumb = false;
    }

    let needLarge = true;
    if (existsSync(largeDest)) {
      const destStat = await fs.stat(largeDest);
      if (destStat.mtimeMs >= srcStat.mtimeMs) needLarge = false;
    }

    const thumbTargetWidth = Math.min(THUMB_WIDTH, srcWidth);
    const largeTargetWidth = Math.min(LARGE_WIDTH, srcWidth);

    if (needThumb) {
      await sharp(fullPath)
        .rotate()
        .resize({ width: thumbTargetWidth, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(thumbDest);
    }

    if (needLarge) {
      await sharp(fullPath)
        .rotate()
        .resize({ width: largeTargetWidth, withoutEnlargement: true })
        .webp({ quality: 86 })
        .toFile(largeDest);
    }

    const thumbMeta = await sharp(thumbDest).metadata();

    return {
      thumbUrl: toUrlPath(path.join('generated', 'products', thumbRel)),
      imageUrl: toUrlPath(path.join('generated', 'products', largeRel)),
      fallbackUrl: originalUrl,
      width: thumbMeta.width || thumbTargetWidth,
      height: thumbMeta.height || Math.round((srcHeight * thumbTargetWidth) / srcWidth),
    };
  } catch (err) {
    console.warn(`[products] Sharp fallback for "${relPath}": ${err.message}`);
    return fallbackResult;
  }
}

export async function generateProducts() {
  await fs.mkdir(PRODUCTS_DIR, { recursive: true });
  await fs.mkdir(path.dirname(OUTPUT_TS_PATH), { recursive: true });

  const sharp = await getSharp();
  const metaMap = await readMetadata();
  const files = await walkProducts(PRODUCTS_DIR);

  const items = [];
  const usedSlugs = new Set();
  const activeGeneratedUrls = new Set();
  const genericCountByCategory = new Map();

  for (const file of files) {
    const parts = file.relPath.split(path.sep);
    const category = parts.length > 1 ? toTitleCase(parts[0]) || 'General' : 'General';
    const { sortOrder, name: derivedName, isGeneric } = parseFilename(file.fileName);

    let fallbackName = derivedName;
    if (isGeneric && category !== 'General') {
      const count = (genericCountByCategory.get(category) ?? 0) + 1;
      genericCountByCategory.set(category, count);
      fallbackName = count === 1 ? category : `${category} ${count}`;
    }

    const posixRel = file.relPath.split(path.sep).join('/');
    const override = metaMap[posixRel] || metaMap[file.fileName] || {};

    let slug = makeSlug(file.relPath);
    let suffix = 2;
    while (usedSlugs.has(slug)) {
      slug = `${makeSlug(file.relPath)}-${suffix++}`;
    }
    usedSlugs.add(slug);

    const imageInfo = await ensureOptimisedImages(sharp, file.fullPath, file.relPath);
    if (imageInfo.thumbUrl.startsWith('/generated/products/')) {
      activeGeneratedUrls.add(path.join(ROOT_DIR, 'public', imageInfo.thumbUrl.slice(1)));
    }
    if (imageInfo.imageUrl.startsWith('/generated/products/')) {
      activeGeneratedUrls.add(path.join(ROOT_DIR, 'public', imageInfo.imageUrl.slice(1)));
    }

    const item = {
      id: slug,
      slug,
      name: typeof override.name === 'string' && override.name.trim() ? override.name.trim() : fallbackName,
      ...(typeof override.nameTa === 'string' && override.nameTa.trim()
        ? { nameTa: override.nameTa.trim() }
        : {}),
      category,
      ...(typeof override.description === 'string' && override.description.trim()
        ? { description: override.description.trim() }
        : {}),
      ...(typeof override.price === 'string' && override.price.trim()
        ? { price: override.price.trim() }
        : {}),
      ...(typeof override.featured === 'boolean' ? { featured: override.featured } : {}),
      sortOrder: Number.isFinite(sortOrder) ? sortOrder : 999999,
      thumbUrl: imageInfo.thumbUrl,
      imageUrl: imageInfo.imageUrl,
      fallbackUrl: imageInfo.fallbackUrl,
      width: imageInfo.width,
      height: imageInfo.height,
    };

    items.push(item);
  }

  items.sort((a, b) => {
    if (a.sortOrder !== b.sortOrder) return a.sortOrder - b.sortOrder;
    return a.name.localeCompare(b.name, undefined, { sensitivity: 'base' });
  });

  const tsContent = `// AUTO-GENERATED FILE — DO NOT EDIT BY HAND.
// Generated by scripts/generate-products.mjs from public/products/.
// Run \`npm run products\` after adding or removing product images.

export interface ProductItem {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly nameTa?: string;
  readonly category: string;
  readonly description?: string;
  readonly price?: string;
  readonly featured?: boolean;
  readonly sortOrder: number;
  readonly thumbUrl: string;
  readonly imageUrl: string;
  readonly fallbackUrl: string;
  readonly width: number;
  readonly height: number;
}

export const PRODUCTS: readonly ProductItem[] = ${JSON.stringify(items, null, 2)};
`;

  await fs.writeFile(OUTPUT_TS_PATH, tsContent, 'utf8');
  await cleanupStaleGenerated(GENERATED_IMAGES_DIR, activeGeneratedUrls);
  console.log(`[products] Generated ${items.length} item(s) -> src/app/data/products.generated.ts`);
}

async function cleanupStaleGenerated(dir, activeFiles) {
  if (!existsSync(dir)) return;
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await cleanupStaleGenerated(full, activeFiles);
      const remaining = await fs.readdir(full);
      if (remaining.length === 0) await fs.rmdir(full);
    } else if (entry.isFile() && !activeFiles.has(full)) {
      await fs.unlink(full);
    }
  }
}

await generateProducts();

if (process.argv.includes('--watch')) {
  console.log(`[products] Watching ${PRODUCTS_DIR} for changes...`);
  let timer = null;
  const trigger = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      generateProducts().catch((err) => console.error('[products] Error:', err));
    }, 250);
  };
  try {
    fsWatch(PRODUCTS_DIR, { recursive: true }, trigger);
  } catch {
    fsWatch(PRODUCTS_DIR, trigger);
  }
}
