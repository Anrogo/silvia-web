// Renders the social preview (scripts/og-image.svg) and the iPhone home-screen icon (from public/favicon.svg)
import { readFileSync } from 'node:fs';
import sharp from 'sharp';

await sharp('scripts/og-image.svg').png().toFile('public/og-image.png');
console.log('public/og-image.png generated');

// iOS rounds the corners itself, so the icon must be a full square without the favicon's radius
const square = readFileSync('public/favicon.svg', 'utf8').replace(/\s*rx="\d+"/, '');
await sharp(Buffer.from(square), { density: 300 }).resize(180, 180).png().toFile('public/apple-touch-icon.png');
console.log('public/apple-touch-icon.png generated');
