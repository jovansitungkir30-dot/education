/** Lists every slot on the area pages that has no photograph of its own.  node scripts/missing-pictures.mjs */
import { createServer } from 'vite';
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const { AREAS } = await server.ssrLoadModule('/src/data/area-content.ts');
const { FOODS, CUSTOMS } = await server.ssrLoadModule('/src/data/heritage.ts');
const m = await server.ssrLoadModule('/src/data/media.ts');
const places = [], life = [], food = new Map(), custom = new Map();
let slots = 0;
for (const [id, a] of Object.entries(AREAS)) {
  for (const p of a.places) { slots++; if (!m.photoRef(id, p.photo) && !(m.COLLECTION[id] ?? []).some((x) => x.spot === p.name)) places.push(`${id} | ${p.name}`); }
  for (const t of a.life) { slots++; if (!m.photoRef(id, t.photo) && !(m.COLLECTION[id] ?? []).some((x) => x.spot === t.title)) life.push(`${id} | ${t.title}`); }
  for (const [k] of a.foods) { slots++; if (!m.HERITAGE_PHOTOS[k]) food.set(k, (food.get(k) ?? 0) + 1); }
  for (const [k] of a.traditions) { slots++; if (!m.HERITAGE_PHOTOS[k]) custom.set(k, (custom.get(k) ?? 0) + 1); }
}
const sum = (x) => [...x.values()].reduce((n, v) => n + v, 0);
console.log(`picture slots ${slots} | without own photo: places ${places.length}, life ${life.length}, dish cards ${sum(food)}, tradition cards ${sum(custom)}`);
console.log('\nPLACES\n' + places.join('\n'));
console.log('\nLIFE\n' + life.join('\n'));
console.log('\nDISHES  ' + [...food].map(([k, n]) => `${k}(${n}) ${FOODS[k].name}`).join('; '));
console.log('\nTRADITIONS  ' + [...custom].map(([k, n]) => `${k}(${n}) ${CUSTOMS[k].name}`).join('; '));
await server.close();
