/** Writes docs/image-coverage.md from the data the site actually uses.  node scripts/image-report.mjs */
import { readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'vite';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const { AREAS } = await server.ssrLoadModule('/src/data/area-content.ts');
const { FOODS, CUSTOMS } = await server.ssrLoadModule('/src/data/heritage.ts');
const m = await server.ssrLoadModule('/src/data/media.ts');
const { ADMIN } = await server.ssrLoadModule('/src/data/atlas.ts');
const baseline = JSON.parse(readFileSync('docs/image-baseline.json', 'utf8'));

const grade = (n) => (n >= 20 ? 'Sangat baik' : n >= 10 ? 'Baik' : n >= 5 ? 'Sedang' : 'Terbatas');
const licences = new Map();
const sources = new Map();
const rows = [];
const gaps = [];
const totals = { slots: 0, empty: 0 };
for (const { id, name, type } of ADMIN) {
  const a = AREAS[id];
  const items = m.galleryFor(id);
  // "Own" pictures belong to this area's material; dish and tradition pictures shared between areas are counted apart.
  const own = items.filter((p) => !p.shared && p.relation !== 'ilustrasi');
  const shared = items.length - own.length;
  const by = (c) => own.filter((p) => p.category === c).length;
  for (const p of items) {
    licences.set(p.license, (licences.get(p.license) ?? new Set()).add(p.page));
    const s = p.source ?? 'Wikimedia Commons';
    sources.set(s, (sources.get(s) ?? new Set()).add(p.page));
  }
  const missing = [
    ...a.places.filter((x) => !m.photoRef(id, x.photo) && !(m.COLLECTION[id] ?? []).some((p) => p.spot === x.name)).map((x) => `tempat: ${x.name}`),
    ...a.life.filter((x) => !m.photoRef(id, x.photo) && !(m.COLLECTION[id] ?? []).some((p) => p.spot === x.title)).map((x) => `cerita: ${x.title}`),
    ...a.traditions.filter(([k]) => !m.HERITAGE_PHOTOS[k]).map(([k]) => `tradisi: ${CUSTOMS[k].name}`),
    ...a.foods.filter(([k]) => !m.HERITAGE_PHOTOS[k]).map(([k]) => `kuliner: ${FOODS[k].name}`),
  ];
  const slots = a.places.length + a.life.length + a.traditions.length + a.foods.length;
  totals.slots += slots;
  totals.empty += missing.length;
  const label = `${type === 'kota' ? 'Kota ' : ''}${name}`;
  rows.push({ label, before: baseline[id].unique, own: own.length, shared, cats: ['landmark', 'lanskap', 'tradisi', 'kuliner', 'kehidupan', 'sejarah'].map(by), slots, filled: slots - missing.length, grade: grade(own.length) });
  if (missing.length) gaps.push(`### ${label} (${missing.length})\n${missing.map((x) => `- ${x}`).join('\n')}`);
}
const table = rows.map((r) => `| ${r.label} | ${r.before} | ${r.own} | ${r.shared} | ${r.cats.join(' | ')} | ${r.filled}/${r.slots} | ${r.grade} |`).join('\n');
const count = (map) => [...map].sort((a, b) => b[1].size - a[1].size).map(([k, v]) => `| ${k} | ${v.size} |`).join('\n');
const grades = ['Sangat baik', 'Baik', 'Sedang', 'Terbatas'].map((g) => `- **${g}** (${rows.filter((r) => r.grade === g).length}): ${rows.filter((r) => r.grade === g).map((r) => r.label).join(', ') || '-'}`).join('\n');

writeFileSync('docs/image-coverage.md', `# Cakupan gambar per wilayah

Dibuat otomatis oleh \`node scripts/image-report.mjs\`.

- **Sebelum**: jumlah gambar unik di halaman wilayah sebelum pencarian ini (termasuk gambar hidangan dan tradisi bersama).
- **Foto daerah**: foto yang melekat pada materi daerah itu, tanpa ilustrasi dan tanpa gambar bersama. Sebagian berupa materi komunitas atau foto arsip.
- **Bersama/ilustrasi**: gambar hidangan atau tradisi yang dipakai lintas wilayah, ditambah foto berlabel ilustrasi.
- **Slot terisi**: kartu tempat, cerita, tradisi, dan kuliner yang punya foto. Sisanya memakai gambar pengganti bertanda "Ilustrasi".
- Peringkat hanya menghitung foto daerah: 20+ sangat baik, 10–19 baik, 5–9 sedang, di bawah 5 terbatas. Peringkat tidak menilai mutu foto.

| Wilayah | Sebelum | Foto daerah | Bersama/ilustrasi | Landmark | Bentang alam | Tradisi | Kuliner | Kehidupan | Sejarah dan benda | Slot terisi | Peringkat |
| --- | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: | --- |
${table}

Slot terisi foto: **${totals.slots - totals.empty} dari ${totals.slots}**.

## Ringkasan peringkat
${grades}

## Sumber (berkas asli unik yang tampil di halaman wilayah)
| Repositori | Foto |
| --- | --: |
${count(sources)}

## Lisensi
| Lisensi | Foto |
| --- | --: |
${count(licences)}

## Cara memeriksa dan mengatribusi
- Lisensi dan nama pembuat diambil dari metadata halaman berkas (Wikimedia Commons) atau dari Openverse untuk Flickr. Lisensi NC dan ND tidak dipakai.
- Setiap foto yang ditambahkan dicatat di \`src/data/gallery-photos.json\`: ID, berkas, judul, keterangan, kategori, hubungan, pembuat, lisensi, halaman asli, URL asli, tanggal akses, dan status verifikasi.
- \`verification: koordinat\` berarti koordinat berkas berada di dalam batas wilayah. \`keterangan\` berarti bersandar pada kategori dan deskripsi pengunggah.
- Foto dicek secara visual terhadap keterangannya. Tidak ada pengecekan lapangan dan belum ada tinjauan ahli.
- Kredit tampil di bawah foto, di penampil foto, dan di panel "Sumber & Kredit".
- Gambar di \`public/illustrations\` digambar oleh \`scripts/make-illustrations.py\`.

## Slot yang masih memakai gambar pengganti
${gaps.join('\n\n')}
`);
console.log('slots', totals.slots, 'with photo', totals.slots - totals.empty);
console.log('own photos total', rows.reduce((n, r) => n + r.own, 0), '| before sum', rows.reduce((n, r) => n + r.before, 0));
console.log(grades);
console.log('sources', [...sources].map(([k, v]) => `${k} ${v.size}`).join(', '));
await server.close();
