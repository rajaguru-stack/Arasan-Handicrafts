#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const MARK_PATH = path.join(ROOT, 'public', 'brand', 'logo-mark.png');
const PUBLIC_DIR = path.join(ROOT, 'public');

/** Wrap one or more PNG buffers into a standard Windows/Browser ICO file. */
function buildIco(pngEntries) {
  const count = pngEntries.length;
  const headerSize = 6 + count * 16;
  const header = Buffer.alloc(headerSize);

  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type 1 = ICO
  header.writeUInt16LE(count, 4);

  let offset = headerSize;
  const parts = [header];

  pngEntries.forEach(({ size, buffer }, idx) => {
    const entryOffset = 6 + idx * 16;
    header.writeUInt8(size >= 256 ? 0 : size, entryOffset);
    header.writeUInt8(size >= 256 ? 0 : size, entryOffset + 1);
    header.writeUInt8(0, entryOffset + 2); // palette
    header.writeUInt8(0, entryOffset + 3); // reserved
    header.writeUInt16LE(1, entryOffset + 4); // planes
    header.writeUInt16LE(32, entryOffset + 6); // bpp
    header.writeUInt32LE(buffer.length, entryOffset + 8);
    header.writeUInt32LE(offset, entryOffset + 12);
    offset += buffer.length;
    parts.push(buffer);
  });

  return Buffer.concat(parts);
}

async function createPaddedSquarePng(size, bgColor) {
  const innerSize = Math.round(size * 0.82);
  const resizedMark = await sharp(MARK_PATH)
    .resize(innerSize, innerSize, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  return sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: bgColor,
    },
  })
    .composite([{ input: resizedMark, gravity: 'center' }])
    .png()
    .toBuffer();
}

const ivoryBg = { r: 255, g: 252, b: 245, alpha: 1 }; // #FFFCF5
const transparentBg = { r: 0, g: 0, b: 0, alpha: 0 };

const png16 = await createPaddedSquarePng(16, transparentBg);
const png32 = await createPaddedSquarePng(32, transparentBg);
const png48 = await createPaddedSquarePng(48, transparentBg);
const appleTouch = await createPaddedSquarePng(180, ivoryBg);

await fs.writeFile(path.join(PUBLIC_DIR, 'favicon-32x32.png'), png32);
await fs.writeFile(path.join(PUBLIC_DIR, 'apple-touch-icon.png'), appleTouch);
await fs.writeFile(
  path.join(PUBLIC_DIR, 'favicon.ico'),
  buildIco([
    { size: 16, buffer: png16 },
    { size: 32, buffer: png32 },
    { size: 48, buffer: png48 },
  ])
);

console.log('[brand-icons] Generated favicon.ico, favicon-32x32.png, and apple-touch-icon.png');
