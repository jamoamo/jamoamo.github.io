// Generates the raster icons and social preview image from SVG sources.
// Run manually after changing the monogram or profile text: `npm run images`.
// The outputs are committed, so CI never needs to run this.
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const pub = new URL('../public/', import.meta.url);
const favicon = await readFile(new URL('favicon.svg', pub));

// apple-touch-icon: 180x180 PNG
await sharp(favicon, { density: 600 }).resize(180, 180).png().toFile(fileURLToPath(new URL('apple-touch-icon.png', pub)));

// favicon.ico: a single 32x32 PNG wrapped in an ICO container (supported by all current browsers)
const png32 = await sharp(favicon, { density: 300 }).resize(32, 32).png().toBuffer();
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(1, 4); // image count
const entry = Buffer.alloc(16);
entry.writeUInt8(32, 0); // width
entry.writeUInt8(32, 1); // height
entry.writeUInt8(0, 2); // palette
entry.writeUInt8(0, 3); // reserved
entry.writeUInt16LE(1, 4); // colour planes
entry.writeUInt16LE(32, 6); // bits per pixel
entry.writeUInt32LE(png32.length, 8);
entry.writeUInt32LE(6 + 16, 12); // offset of image data
await writeFile(new URL('favicon.ico', pub), Buffer.concat([header, entry, png32]));

// og-image.png: 1200x630 social preview
const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#111316"/>
  <rect x="0" y="0" width="14" height="630" fill="#4fc4b4"/>
  <g transform="translate(96 96) scale(3.5)">
    <rect width="32" height="32" rx="7" fill="#0f6e63"/>
    <path d="M13 8h7v11.5a5.5 5.5 0 0 1-11 0" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <text x="96" y="370" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="88" font-weight="700" fill="#e8e6e1">James Amoore</text>
  <text x="96" y="440" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="40" fill="#a3a9b1">Software engineer · Java · open source</text>
  <text x="96" y="540" font-family="Consolas, Menlo, monospace" font-size="34" fill="#4fc4b4">jamoamo.dev</text>
</svg>`;
await sharp(Buffer.from(ogSvg)).png().toFile(fileURLToPath(new URL('og-image.png', pub)));

console.log('Generated apple-touch-icon.png, favicon.ico and og-image.png in public/');
