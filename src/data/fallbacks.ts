/**
 * One fallback system for every picture slot. Order: the item's own photograph (handled by the caller), then,
 * for natural scenery only, a photograph of similar scenery (this area first), then a drawn illustration of the
 * category. Both substitutes carry `relation: 'ilustrasi'` and `fallback`, and are badged on screen.
 * Mosques, museums, dishes, and ceremonies never borrow another object's photograph.
 */
import { COLLECTION, type MediaItem } from './media';

export type Illustration =
  | 'air-terjun' | 'anyaman' | 'bangunan' | 'buah' | 'gua' | 'ibadah' | 'ikan' | 'kampung' | 'kopi' | 'kue' | 'kuliner' | 'lanskap'
  | 'mi' | 'minuman' | 'museum' | 'musik' | 'naskah' | 'pantai' | 'pasar' | 'pelabuhan' | 'rumah-adat' | 'sawah' | 'sayur' | 'situs'
  | 'tari' | 'tenun' | 'umbi' | 'upacara';

const LABEL: Record<Illustration, string> = {
  'air-terjun': 'air terjun', anyaman: 'anyaman', bangunan: 'bangunan bersejarah', buah: 'buah', gua: 'gua', ibadah: 'tempat ibadah',
  ikan: 'masakan ikan', kampung: 'kampung', kopi: 'kopi', kue: 'kue tradisional', kuliner: 'hidangan', lanskap: 'bentang alam', mi: 'mi berkuah',
  minuman: 'minuman', museum: 'museum', musik: 'alat musik', naskah: 'naskah', pantai: 'pantai', pasar: 'pasar', pelabuhan: 'perahu dan pelabuhan',
  'rumah-adat': 'rumah adat', sawah: 'sawah', sayur: 'masakan sayur', situs: 'situs sejarah', tari: 'tari', tenun: 'kain tenun', umbi: 'olahan umbi', upacara: 'upacara adat',
};

export interface Visual extends MediaItem {
  fallback?: boolean;
}

export const illustration = (kind: Illustration): Visual => ({
  file: `illustrations/${kind}.svg`,
  alt: `Ilustrasi ${LABEL[kind]}`,
  relation: 'ilustrasi',
  verification: 'keterangan',
  author: 'RuangNusantara',
  license: 'Gambar buatan situs ini',
  licenseUrl: '',
  page: '',
  source: 'RuangNusantara',
  fallback: true,
});

/** First matching rule wins; the order matters. */
const RULES: [RegExp, Illustration][] = [
  [/air terjun|sampuran|pemandian|air panas|air soda|aek /i, 'air-terjun'],
  [/\bgua\b/i, 'gua'],
  [/pantai|pulau|selancar|water front/i, 'pantai'],
  [/pelabuhan|dermaga|nelayan|perikanan|keramba|melaut|gurita|laut\b/i, 'pelabuhan'],
  [/museum|gedung budaya/i, 'museum'],
  [/masjid|gereja|vihara|ibadah|religi|pesantren|salib/i, 'ibadah'],
  [/candi|makam|benteng|arkeologi|mejan|situs|megalit|puing/i, 'situs'],
  [/rumah adat|bagas|rumah bolon|omo|huta |siwaluh/i, 'rumah-adat'],
  [/desa|kampung|permukiman|kuta /i, 'kampung'],
  [/pasar|poken|toko|sentra|dagang|oleh-oleh/i, 'pasar'],
  [/istana|stasiun|bangunan|rumah|tugu|monumen|kawasan kota/i, 'bangunan'],
  [/kopi/i, 'kopi'],
  [/tenun|ulos|songket|menenun|\bkain\b/i, 'tenun'],
  [/sawah|tani|kebun|ladang|panen|lumbung|pangan|salak|pertanian/i, 'sawah'],
  [/gordang|genderang|gondang|musik|sikambang/i, 'musik'],
  [/tari|tortor|dedeng|maena|pantun/i, 'tari'],
];

const matchKind = (text: string, otherwise: Illustration): Illustration => RULES.find(([rx]) => rx.test(text))?.[1] ?? otherwise;

const FOOD: Record<string, Illustration> = {
  arsik: 'ikan', naniura: 'ikan', holat: 'ikan', gulaiMasam: 'ikan', ikanPacak: 'ikan', ikanSale: 'ikan', lautTanjungbalai: 'ikan', guritaNias: 'pelabuhan', hambaeNititi: 'kuliner',
  miGomak: 'mi', mieRebusTebing: 'mi', toge: 'minuman', kopiSidikalang: 'kopi', kopiMandailing: 'kopi', rambutan: 'buah', andaliman: 'buah',
  ombus: 'kue', lampet: 'kue', cimpa: 'kue', bika: 'kue', kueKacang: 'kue', dodolBengkel: 'kue', alame: 'kue', sasagun: 'kue', tipatipa: 'kue', rotiGanda: 'kue',
  sihobuk: 'buah', halua: 'buah', lemang: 'kue', tapaiBatuBara: 'kue', gowi: 'umbi', lehedalo: 'sayur', anyangPakis: 'sayur', pakkat: 'sayur', terites: 'sayur', buburPedas: 'kuliner',
};

const CUSTOM: Record<string, Illustration> = {
  tortor: 'tari', moyo: 'tari', maena: 'tari', gubang: 'tari', dulang: 'tari', faluaya: 'tari', pisoSurit: 'tari', fahombo: 'kampung',
  gordang: 'musik', sisibah: 'musik', sikambang: 'musik', ketoprakDor: 'tari', opera: 'tari', sinandong: 'musik', hoho: 'musik',
  ulos: 'tenun', uisKaro: 'tenun', tenunBatuBara: 'tenun', bolaNafo: 'anyaman', pustaha: 'naskah', gorga: 'rumah-adat', omoHada: 'rumah-adat', bagasGodang: 'rumah-adat',
  marsialapari: 'sawah', haminjon: 'sawah', kerjaTahun: 'sawah', pestaTapai: 'pasar',
};

export const foodIllustration = (id: string) => illustration(FOOD[id] ?? 'kuliner');
export const customIllustration = (id: string) => illustration(CUSTOM[id] ?? 'upacara');

const SCENERY: Partial<Record<Illustration, RegExp>> = {
  'air-terjun': /air terjun/i,
  pantai: /pantai|pesisir/i,
};

let pool: (MediaItem & { area: string })[] | null = null;
const scenery = () =>
  (pool ??= Object.entries(COLLECTION).flatMap(([area, list]) => list.filter((p) => p.category === 'lanskap' || p.category === 'landmark').map((p) => ({ ...p, area }))));

const NEUTRAL: Illustration[] = ['kampung', 'lanskap', 'sawah', 'pasar'];

const hash = (s: string) => [...s].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);

/**
 * A substitute for a place or a daily-life story. `taken` holds files already used on the page, so that one
 * borrowed photograph does not stand in for two objects.
 */
export function substitute(areaId: string, text: string, taken: Set<string>): Visual {
  const kind = matchKind(text, 'lanskap');
  const wanted = SCENERY[kind];
  if (wanted) {
    const fits = scenery().filter((p) => wanted.test(p.alt) && !taken.has(p.file));
    const near = fits.filter((p) => p.area === areaId);
    const list = near.length ? near : fits;
    if (list.length) {
      const pick = list[hash(areaId + text) % list.length];
      taken.add(pick.file);
      const noun = kind === 'pantai' ? 'pantai' : 'air terjun';
      return { ...pick, alt: `Ilustrasi ${noun} (foto tempat lain)`, relation: 'ilustrasi', title: pick.alt, fallback: true };
    }
  }
  // The same drawing is not repeated within a section while a neutral alternative is free.
  const choice = [kind, ...NEUTRAL].find((k) => !taken.has(illustration(k).file)) ?? kind;
  taken.add(illustration(choice).file);
  return illustration(choice);
}
