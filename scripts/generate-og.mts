/**
 * Renders public/og.png (1200x630, the link-preview image) in the colors of the
 * active palette. Run after changing `activePalette`:  npm run og
 */
import sharp from 'sharp';
import { activePalette, palettes } from '../src/data/palettes.ts';

const base = {
  paper: '#f3f1ec',
  paper2: '#eae6dd',
  ink: '#1f2632',
  'ink-soft': '#474e5c',
  muted: '#5d6471',
  signal: '#d8623f',
  'signal-text': '#ad4724',
  'signal-strong': '#c0512c',
  'tone-bg': '#2b3340',
  'tone-fg': '#f2f4f8',
};
const light: Record<string, string> = palettes[activePalette].light;
const band: Record<string, string> =
  (palettes[activePalette] as { band?: Record<string, string> }).band ?? {};
const t = { ...base, ...light, ...band };
// A palette with a color band uses it as the card background, like its hero.
const bg = light['band-bg'] ?? t.paper;
const font = `font-family="Arial, Helvetica, sans-serif"`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${bg}"/>
  <rect x="0" y="606" width="1200" height="24" fill="${t['signal-strong']}"/>
  <rect x="92" y="116" width="46" height="3" fill="${t.signal}"/>
  <text x="156" y="126" ${font} font-size="22" font-weight="700" letter-spacing="6" fill="${t['signal-text']}">FULL-STACK ENGINEER</text>
  <text x="86" y="282" ${font} font-size="168" font-weight="900" letter-spacing="-6" fill="${t.ink}">Ronald</text>
  <text x="86" y="420" ${font} font-size="168" font-weight="900" letter-spacing="-6" fill="${t.signal}">Terceros</text>
  <text x="92" y="488" ${font} font-size="32" font-weight="700" fill="${t['ink-soft']}">TypeScript - React / Next.js - Node.js / NestJS - PostgreSQL</text>
  <text x="92" y="546" ${font} font-size="24" fill="${t.muted}">Bolivia - Remote - UTC-4</text>
  <text x="1108" y="546" text-anchor="end" ${font} font-size="24" font-weight="700" letter-spacing="1" fill="${t.ink}">ronaldterceros.com</text>
  <rect x="1004" y="92" width="104" height="104" rx="22" fill="${t['tone-bg']}"/>
  <text x="1056" y="160" text-anchor="middle" ${font} font-size="44" font-weight="900" fill="${t['tone-fg']}">RT</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile('public/og.png');
console.log(`public/og.png written for palette "${activePalette}"`);
