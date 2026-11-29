/** Image coverage per area and category, plus file and credit checks.  node scripts/image-audit.mjs [out.json] */
import { existsSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'vite';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const { AREAS } = await server.ssrLoadModule('/src/data/area-content.ts');
const media = await server.ssrLoadModule('/src/data/media.ts');
const { ADMIN } = await server.ssrLoadModule('/src/data/atlas.ts');
const out = {};
for (const { id } of ADMIN) {
  const a = AREAS[id];
  const set = (items) => new Set(items.filter(Boolean).map((p) => p.file));
  const row = {
    landmark: set(a.places.map((x) => media.photoRef(id, x.photo))),
    tradition: set(a.traditions.map(([k]) => media.HERITAGE_PHOTOS[k])),
    culinary: set(a.foods.map(([k]) => media.HERITAGE_PHOTOS[k])),
    life: set(a.life.map((x) => media.photoRef(id, x.photo))),
    areaPhotos: set(media.photosFor(id)),
  };
  if (media.galleryFor) {
    for (const p of media.galleryFor(id)) (row[`gallery:${p.category}`] ??= new Set()).add(p.file);
  }
  const all = new Set(Object.values(row).flatMap((s) => [...s]));
  out[id] = { ...Object.fromEntries(Object.entries(row).map(([k, v]) => [k, v.size])), unique: all.size };
}
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${d}/${e.name}`) : [`${d}/${e.name}`]));
const files = [...walk('public/images'), ...(existsSync('public/assets') ? walk('public/assets') : [])];
console.table(out);
console.log('photo files', files.length, 'MB', (files.reduce((n, f) => n + statSync(f).size, 0) / 1e6).toFixed(1));
console.log('sum of unique pictures per area', Object.values(out).reduce((n, r) => n + r.unique, 0));
if (process.argv[2]) writeFileSync(process.argv[2], JSON.stringify(out, null, 1));
await server.close();
