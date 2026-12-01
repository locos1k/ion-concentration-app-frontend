import { readFileSync } from 'node:fs';
import sharp from 'sharp';

const favicon = readFileSync('public/favicon.svg', 'utf8');

const render = (size, out) => {
  const svg = favicon.replace('<svg ', `<svg width="${size}" height="${size}" `);
  return sharp(Buffer.from(svg)).png().toFile(out);
};

await render(192, 'public/pwa-192.png');
await render(512, 'public/pwa-512.png');
await render(180, 'public/apple-touch-icon.png');
console.log('PWA icons generated');