/** Checks the area pages' data: counts, unresolved or missing pictures, attribution, and repeats.  node scripts/audit-content.mjs */
import { existsSync } from 'node:fs';
import { createServer } from 'vite';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const load = (p) => server.ssrLoadModule(p);
const { AREAS } = await load('/src/data/area-content.ts');
const { FOODS, CUSTOMS } = await load('/src/data/heritage.ts');
const { photoRef, photosFor, HERITAGE_PHOTOS, ATLAS_PHOTOS } = await load('/src/data/media.ts');
const { SOURCES, checkOf } = await load('/src/data/sources.ts');

const problems = [];
const low = [];
const total = { places: 0, traditions: 0, foods: 0, life: 0 };
const uniq = { traditions: new Set(), foods: new Set() };
const used = new Map();
const cited = new Set();
console.log('area'.padEnd(22), 'plc trd fod lif | plcPic trdPic fodPic lifPic | src read');
for (const [id, a] of Object.entries(AREAS)) {
  const pics = { places: 0, traditions: 0, foods: 0, life: 0 };
  const sources = new Set([...a.people.sources, ...a.timeline.flatMap((m) => m.sources)]);
  const seen = new Map();
  for (const section of ['places', 'life']) {
    for (const x of a[section]) {
      const p = photoRef(id, x.photo);
      if (x.photo && !p) problems.push(`${id}: unresolved photo ${x.photo}`);
      if (p) {
        pics[section]++;
        used.set(p.file, p);
        if (seen.has(`${section}:${p.file}`)) problems.push(`${id}: same picture twice in ${section}: ${p.file}`);
        seen.set(`${section}:${p.file}`, 1);
      }
      x.sources.forEach((s) => sources.add(s));
      if (!x.sources.length) problems.push(`${id}: no source for ${x.name ?? x.title}`);
      if (!x.text || x.text.length < 40) problems.push(`${id}: thin text for ${x.name ?? x.title}`);
    }
  }
  for (const [section, catalogue] of [['traditions', CUSTOMS], ['foods', FOODS]]) {
    const ids = a[section].map((l) => l[0]);
    if (new Set(ids).size !== ids.length) problems.push(`${id}: duplicate ${section} link`);
    for (const key of ids) {
      if (!catalogue[key]) { problems.push(`${id}: unknown ${section} ${key}`); continue; }
      uniq[section].add(key);
      catalogue[key].sources.forEach((s) => sources.add(s));
      const p = HERITAGE_PHOTOS[key];
      if (p) { pics[section]++; used.set(p.file, p); }
    }
  }
  for (const p of photosFor(id)) used.set(p.file, p);
  for (const s of sources) { cited.add(s); if (!SOURCES[s]) problems.push(`${id}: unknown source ${s}`); }
  for (const k of Object.keys(total)) total[k] += a[k].length;
  const read = [...sources].filter((s) => SOURCES[s] && checkOf(s) === 'read').length;
  console.log(id.padEnd(22), ['places', 'traditions', 'foods', 'life'].map((k) => String(a[k].length).padStart(3)).join(' '), '|', ['places', 'traditions', 'foods', 'life'].map((k) => String(pics[k]).padStart(6)).join(' '), '|', String(sources.size).padStart(3), String(read).padStart(4));
  for (const [k, min] of [['places', 3], ['traditions', 3], ['foods', 3]]) if (a[k].length < min) low.push(`${id}: ${k} ${a[k].length}`);
}
for (const p of used.values()) {
  if (!existsSync(`public/${p.file}`)) problems.push(`missing file ${p.file}`);
  if (!p.author || !p.license || !p.page || !p.alt) problems.push(`incomplete credit ${p.file}`);
}
for (const [k, p] of Object.entries(ATLAS_PHOTOS)) if (!used.has(p.file)) problems.push(`unused atlas photo ${k}`);
const pages = new Map();
for (const p of used.values()) pages.set(decodeURIComponent(p.page).replaceAll(' ', '_'), [...(pages.get(decodeURIComponent(p.page).replaceAll(' ', '_')) ?? []), p.file]);
const repeated = [...pages.values()].filter((v) => v.length > 1);

console.log('\nentries', total, '| unique traditions', uniq.traditions.size, 'foods', uniq.foods.size);
console.log('photos used on area pages', used.size, '| new atlas photos', Object.keys(ATLAS_PHOTOS).length, '| distinct sources cited', cited.size, '| of them read', [...cited].filter((s) => checkOf(s) === 'read').length);
console.log('\nsame original stored as two files:', repeated.length ? repeated : 'none');
console.log('\nbelow research target (' + low.length + '):\n ' + low.join('\n '));
console.log('\nPROBLEMS (' + problems.length + '):\n ' + problems.join('\n '));
await server.close();
process.exit(problems.some((p) => /unresolved|missing|unknown|credit/.test(p)) ? 1 : 0);
