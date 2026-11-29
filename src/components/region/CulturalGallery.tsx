/**
 * The area's exhibition: filter by theme, one lead picture, then a masonry wall that grows on request.
 * Opening a picture shows it uncropped with caption, credit, source and provenance.
 */
import { useState } from 'react';
import { GALLERY_CATEGORIES, type GalleryCategory, type GalleryItem } from '../../data/media';
import Lightbox from './Lightbox';
import SafeImage, { IllustrationBadge } from './SafeImage';

const STEP = 12;

function Tile({ item, onOpen, lead = false }: { item: GalleryItem; onOpen: () => void; lead?: boolean }) {
  return (
    <figure className="m-0">
      <button type="button" className="relative block w-full cursor-zoom-in overflow-hidden rounded-sm bg-ink/10" onClick={onOpen} aria-label={`Perbesar foto: ${item.alt}`}>
        <SafeImage
          src={`./${item.file}`}
          alt={item.alt}
          width={item.width}
          height={item.height}
          className={`block w-full transition-transform duration-500 hover:scale-[1.03] ${lead ? 'max-h-[32rem] object-cover' : 'h-auto'}`}
        />
        {item.relation === 'ilustrasi' && <IllustrationBadge />}
      </button>
      <figcaption className="mt-2 border-l-2 border-gold-500 pl-3">
        <span className="block text-[11px] font-extrabold tracking-wider text-terracotta-700 uppercase">{GALLERY_CATEGORIES[item.category]}{item.relation === 'arsip' ? ' · Arsip' : ''}</span>
        <span className={`block leading-snug ${lead ? 'text-base' : 'text-sm'}`}>{item.alt}</span>
      </figcaption>
    </figure>
  );
}

export default function CulturalGallery({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState<GalleryCategory | null>(null);
  const [limit, setLimit] = useState(STEP);
  const [open, setOpen] = useState<number | null>(null);
  const list = filter ? items.filter((x) => x.category === filter) : items;
  const kinds = (Object.keys(GALLERY_CATEGORIES) as GalleryCategory[]).filter((k) => items.some((x) => x.category === k));
  const [lead, ...rest] = list;
  const pick = (k: GalleryCategory | null) => { setFilter(k); setLimit(STEP); };

  return (
    <>
      {kinds.length > 1 && (
        <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Saring galeri">
          <button type="button" className="chip" aria-pressed={!filter} onClick={() => pick(null)}>Semua ({items.length})</button>
          {kinds.map((k) => (
            <button key={k} type="button" className="chip" aria-pressed={filter === k} onClick={() => pick(k)}>
              {GALLERY_CATEGORIES[k]} ({items.filter((x) => x.category === k).length})
            </button>
          ))}
        </div>
      )}
      {lead && <div className="mb-8"><Tile key={lead.file} item={lead} lead onOpen={() => setOpen(0)} /></div>}
      <ul className="m-0 columns-2 gap-4 p-0 xl:columns-3">
        {rest.slice(0, limit).map((item, i) => (
          <li key={item.file} className="mb-6 list-none break-inside-avoid"><Tile item={item} onOpen={() => setOpen(i + 1)} /></li>
        ))}
      </ul>
      {rest.length > limit && (
        <button type="button" className="btn btn-line" onClick={() => setLimit(limit + STEP)}>Tampilkan lebih banyak ({rest.length - limit} lagi)</button>
      )}
      <Lightbox items={list} at={open} onChange={setOpen} />
    </>
  );
}
