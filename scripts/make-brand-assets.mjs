/**
 * Generates the favicon, apple touch icon and Open Graph image.
 *
 *   node scripts/make-brand-assets.mjs
 *
 * All three are written as STATIC files into app/, where Next picks them up
 * by filename convention. Deliberately not generated at request time with
 * next/og: that needs a runtime renderer, and this site runs on Cloudflare
 * Workers where that is one more thing to go wrong for an image that never
 * changes.
 *
 * The mark is the same enamel plate and two waves as components/Logo.tsx.
 * If that changes, change it here too and re-run.
 *
 * The OG card is a cobalt enamel field, because it is the first thing most
 * visitors see: Cristi sends the link on WhatsApp, and the preview should
 * already be the page they are about to open.
 */

import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const COBALT = '#1b3a6b';
const MILK = '#f7f5f0';
const IRON = '#14181c';
const SIGNAL = '#b4291f';

/**
 * The logo path data, shared by every asset: a rimmed plate with two waves.
 * Strokes only, so the mark inverts by swapping one colour.
 */
const mark = (stroke, width = 2.4) => `
  <rect x="4.2" y="4.2" width="31.6" height="31.6" rx="2.5"
        fill="none" stroke="${stroke}" stroke-width="${width}"/>
  <path d="M10.5 17.5q4.75-5 9.5 0t9.5 0"
        fill="none" stroke="${stroke}" stroke-width="${width - 0.2}" stroke-linecap="round"/>
  <path d="M10.5 25.5q4.75-5 9.5 0"
        fill="none" stroke="${stroke}" stroke-width="${width - 0.2}" stroke-linecap="round"/>
`;

// ------------------------------------------------------------- favicon.svg
// Scalable, a few hundred bytes, and sharp at every size a browser asks for.
// At 16px the plate rim and the tab's own edge would fight, so the favicon
// drops the rim and keeps the waves — the one part still legible that small.
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">
  <rect width="40" height="40" rx="4" fill="${COBALT}"/>
  <path d="M8 17.5q6-6 12 0t12 0" fill="none" stroke="${MILK}" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M8 26q6-6 12 0" fill="none" stroke="${MILK}" stroke-width="3.4" stroke-linecap="round"/>
</svg>`;

// ----------------------------------------------------------- apple-icon.png
// iOS ignores transparency and adds its own corners, so paint the full square.
const appleIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 40 40">
  <rect width="40" height="40" fill="${COBALT}"/>
  <path d="M8 17.5q6-6 12 0t12 0" fill="none" stroke="${MILK}" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M8 26q6-6 12 0" fill="none" stroke="${MILK}" stroke-width="3.4" stroke-linecap="round"/>
</svg>`;

// ------------------------------------------------------ opengraph-image.png
// What someone sees when Cristi sends the link on WhatsApp. The enamel field,
// the name, one plain line and the phone number — no claims, nothing that
// needs translating. The number is on the card for the same reason it is in
// the hero: the offer is a person you can call.
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${COBALT}"/>

  <g transform="translate(96 84) scale(2.2)">
    ${mark(MILK, 2.4)}
  </g>

  <text x="96" y="270" font-family="Verdana, DejaVu Sans, sans-serif"
        font-size="64" font-weight="700" fill="${MILK}">PureWaveLiving</text>

  <text x="96" y="336" font-family="Verdana, DejaVu Sans, sans-serif"
        font-size="30" fill="${MILK}" opacity="0.85">Kangen water machines in Constan&#539;a</text>

  <text x="96" y="446" font-family="Verdana, DejaVu Sans, sans-serif"
        font-size="52" font-weight="700" fill="${MILK}">+40 727 284 658</text>
  <rect x="96" y="466" width="512" height="4" fill="${MILK}"/>

  <rect x="96" y="520" width="548" height="62" fill="${SIGNAL}" stroke="${IRON}" stroke-width="3"/>
  <text x="124" y="561" font-family="Verdana, DejaVu Sans, sans-serif"
        font-size="26" font-weight="700" fill="#ffffff">Free demo &#183; purewaveliving.com</text>
</svg>`;

await writeFile('app/icon.svg', favicon);
console.log(`  app/icon.svg            ${favicon.length} bytes`);

for (const [file, svg, w, h] of [
  ['app/apple-icon.png', appleIcon, 180, 180],
  ['app/opengraph-image.png', og, 1200, 630],
]) {
  const buf = await sharp(Buffer.from(svg)).resize(w, h).png({ compressionLevel: 9 }).toBuffer();
  await writeFile(file, buf);
  console.log(`  ${file.padEnd(23)} ${(buf.length / 1024).toFixed(0)} KB  ${w}x${h}`);
}

// Twitter reuses the OG image; Next maps twitter-image.png automatically.
const twitter = await sharp(Buffer.from(og)).resize(1200, 630).png({ compressionLevel: 9 }).toBuffer();
await writeFile('app/twitter-image.png', twitter);
console.log(`  app/twitter-image.png   ${(twitter.length / 1024).toFixed(0)} KB  1200x630`);
