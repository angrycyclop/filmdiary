import { copyFile, mkdir } from 'node:fs/promises';

const vendorDir = new URL('../vendor/', import.meta.url);
await mkdir(vendorDir, { recursive: true });

const files = [
  ['jszip/dist/jszip.min.js', 'jszip.min.js'],
  ['jszip/LICENSE.markdown', 'jszip.LICENSE.markdown'],
  ['leaflet/dist/leaflet.js', 'leaflet.js'],
  ['leaflet/dist/leaflet.css', 'leaflet.css'],
  ['leaflet/LICENSE', 'leaflet.LICENSE']
];

await Promise.all(files.map(([source, destination]) => copyFile(
  new URL(`../node_modules/${source}`, import.meta.url),
  new URL(destination, vendorDir)
)));

console.log(`Synchronized ${files.length} vendored files.`);
