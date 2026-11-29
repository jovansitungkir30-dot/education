/** Photos with short captions. Opening one shows it uncropped with credit and provenance. */
import { useState } from 'react';
import { RELATIONS, type MediaItem } from '../../data/media';
import Lightbox from './Lightbox';

export default function CulturalGallery({ items }: { items: MediaItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <ul className="m-0 columns-2 gap-4 p-0 xl:columns-3">
        {items.map((item, i) => (
          <li key={item.file} className="mb-6 list-none break-inside-avoid">
            <figure className="m-0">
              <button type="button" className="relative block w-full cursor-zoom-in overflow-hidden rounded-sm bg-ink/10" onClick={() => setOpen(i)} aria-label={`Perbesar foto: ${item.alt}`}>
                <img src={`./${item.file}`} alt={item.alt} width={(item as MediaItem & { width?: number }).width} height={(item as MediaItem & { height?: number }).height} loading="lazy" decoding="async" className="block h-auto w-full transition-transform duration-500 hover:scale-[1.03]" />
              </button>
              <figcaption className="mt-2 border-l-2 border-gold-500 pl-3">
                <span className="block text-[11px] font-extrabold tracking-wider text-terracotta-700 uppercase">{RELATIONS[item.relation].label}</span>
                <span className="block text-sm leading-snug">{item.alt}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <Lightbox items={items} at={open} onChange={setOpen} />
    </>
  );
}
