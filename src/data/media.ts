/** Photos and recordings, with their provenance. Edit the JSON files to add or correct an item. */
import areaPhotos from './landmark-photos.json';
import heritagePhotos from './heritage-photos.json';
import atlasPhotos from './atlas-photos.json';
import audio from './audio.json';
import { CONTENT_LINKS } from './atlas';
import { photo, type PhotoId } from './photos';
import { regionById } from './regions';

/** What a photograph actually shows in relation to the area it appears under. */
export type Relation = 'objek' | 'wilayah' | 'arsip' | 'ilustrasi' | 'komunitas';

export const RELATIONS: Record<Relation, { label: string; hint: string }> = {
  objek: { label: 'Objek yang dibahas', hint: 'Memperlihatkan landmark atau benda yang dibahas, atau bagiannya.' },
  wilayah: { label: 'Suasana wilayah', hint: 'Diambil di wilayah ini, tetapi bukan foto landmarknya.' },
  arsip: { label: 'Foto arsip', hint: 'Foto lama. Keadaan sekarang bisa sudah berbeda.' },
  ilustrasi: { label: 'Ilustrasi', hint: 'Subjeknya berkaitan, tetapi difoto di tempat lain atau tempatnya tidak diketahui.' },
  komunitas: { label: 'Materi komunitas', hint: 'Berasal dari halaman komunitas terkait. Belum tentu diambil di wilayah ini.' },
};

export interface MediaItem {
  file: string;
  alt: string;
  relation: Relation;
  /** Where the picture was taken, as far as it is known. */
  place?: string;
  /** 'koordinat': the file's GPS tag falls inside the area. 'keterangan': relies on the uploader's description. */
  verification: 'koordinat' | 'keterangan';
  author: string;
  license: string;
  licenseUrl: string;
  page: string;
  title?: string;
}

export const AREA_PHOTOS = areaPhotos as unknown as Record<string, MediaItem[]>;

/** Photos added with the regional enrichment. Keys with a slash belong to one area; others to a food or tradition. */
export const ATLAS_PHOTOS = atlasPhotos as unknown as Record<string, MediaItem>;

/** An area's own photographs, then those of linked community pages, labelled as such. */
export function photosFor(id: string): MediaItem[] {
  const own = AREA_PHOTOS[id] ?? [];
  const linked = [...new Set((CONTENT_LINKS[id] ?? []).flatMap((c) => regionById(c)?.photos ?? []))];
  return [...own, ...linked.map((p) => ({ ...photo(p), relation: 'komunitas' as const, verification: 'keterangan' as const }))];
}

export interface Recording {
  word: string;
  file: string;
  speaker: string;
  author: string;
  license: string;
  licenseUrl: string;
  page: string;
}

export type Language = 'bbc' | 'btx' | 'btm' | 'nia';

export const LANGUAGES: Record<Language, string> = {
  bbc: 'Batak Toba',
  btx: 'Karo',
  btm: 'Mandailing',
  nia: 'Nias (Li Niha)',
};

export const RECORDINGS = audio as Record<Language, Recording[]>;

/** Languages of communities named on an area's page. A language is not confined to that area. */
export const AREA_LANGUAGES: Record<string, Language[]> = {
  samosir: ['bbc'], toba: ['bbc'], 'tapanuli-utara': ['bbc'], karo: ['btx'], 'mandailing-natal': ['btm'],
  nias: ['nia'], 'nias-selatan': ['nia'], 'nias-utara': ['nia'], 'nias-barat': ['nia'], 'kota-gunungsitoli': ['nia'],
};

export const HERITAGE_PHOTOS: Record<string, MediaItem> = {
  ...Object.fromEntries(Object.entries(ATLAS_PHOTOS).filter(([k]) => !k.includes('/'))),
  ...(heritagePhotos as unknown as Record<string, MediaItem>),
  rambutan: AREA_PHOTOS['kota-binjai'][4],
};

/** Resolves the photo reference of a place or a daily-life topic (see data/regional/types.ts). */
export function photoRef(areaId: string, ref?: string): MediaItem | undefined {
  if (!ref) return undefined;
  const [kind, value] = ref.split(':');
  if (kind === 'own') return AREA_PHOTOS[areaId]?.[Number(value)];
  if (kind === 'heritage') return HERITAGE_PHOTOS[value];
  if (kind === 'pic') return { ...photo(value as PhotoId), relation: 'komunitas', verification: 'keterangan' };
  return ATLAS_PHOTOS[ref];
}
