/** Image-led discovery of an area's places: pick a card, then read its story beside its pictures. */
import { useMemo, useRef, useState } from 'react';
import { substitute } from '../../data/fallbacks';
import type { Sight } from '../../data/area-content';
import { COLLECTION, photoRef, type MediaItem } from '../../data/media';
import { SourceLinks } from '../ui';
import { Figure } from './Lightbox';
import SafeImage, { IllustrationBadge } from './SafeImage';

/** The place's own picture first, then collected pictures that show the same place. */
export function placePictures(areaId: string, place: Sight): MediaItem[] {
  const all = [photoRef(areaId, place.photo), ...(COLLECTION[areaId] ?? []).filter((p) => p.spot === place.name)];
  return all.filter((p, i): p is MediaItem => !!p && all.findIndex((q) => q?.file === p.file) === i);
}

function Pictures({ items }: { items: MediaItem[] }) {
  const [at, setAt] = useState(0);
  return (
    <div className="p-3 [&_figcaption]:text-ivory [&_figcaption_span]:!text-ivory">
      <Figure key={items[at].file} item={items[at]} imgClass="aspect-[4/3] max-h-[28rem]" />
      {items.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto p-1" role="group" aria-label="Foto tempat ini">
          {items.map((p, i) => (
            <button key={p.file} type="button" aria-pressed={i === at} aria-label={`Foto ${i + 1}: ${p.alt}`} onClick={() => setAt(i)} className={`h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded border-2 ${i === at ? 'border-gold-300' : 'border-transparent opacity-70 hover:opacity-100'}`}>
              <SafeImage src={`./${p.file}`} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function PlacesExplorer({ areaId, places }: { areaId: string; places: Sight[] }) {
  const [at, setAt] = useState(0);
  const detail = useRef<HTMLDivElement>(null);
  const x = places[at];
  // Every place gets a picture; substitutes share one list of borrowed files so none appears twice.
  const visuals = useMemo(() => {
    const taken = new Set<string>();
    return places.map((p) => {
      const own = placePictures(areaId, p);
      return own.length ? own : [substitute(areaId, `${p.name} ${p.kind ?? ''}`, taken)];
    });
  }, [areaId, places]);

  const pick = (i: number) => {
    setAt(i);
    // On narrow screens the detail sits above the cards and may be out of view.
    if (window.matchMedia('(max-width: 63.99rem)').matches) detail.current?.scrollIntoView({ block: 'nearest' });
  };

  return (
    <>
      <div ref={detail} className="scroll-mt-34 overflow-hidden rounded-lg bg-forest-900 text-ivory lg:scroll-mt-24">
        <div className="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <Pictures key={x.name} items={visuals[at]} />
          <div className="p-5 sm:p-7" aria-live="polite">
            {x.kind && <p className="eyebrow m-0 text-gold-300">{x.kind}</p>}
            <h3 className="mt-2 mb-1 text-3xl">{x.name}</h3>
            {x.where && <p className="mt-0 mb-3 text-sm opacity-80"><span aria-hidden="true">⌖ </span><span className="sr-only">Lokasi: </span>{x.where}</p>}
            <p className="mt-0 max-w-[60ch] leading-[1.75]">{x.text}<span className="[&_button]:!text-gold-300 [&_button:hover]:!bg-forest-700"><SourceLinks ids={x.sources} /></span></p>
          </div>
        </div>
      </div>
      <ul className="mt-4 mb-0 grid grid-cols-2 gap-3 p-0 sm:grid-cols-3 xl:grid-cols-4" aria-label="Daftar tempat">
        {places.map((p, i) => {
          const thumb = visuals[i][0];
          return (
            <li key={p.name} className="list-none">
              <button type="button" aria-pressed={i === at} onClick={() => pick(i)} className={`relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-md border-2 bg-white/70 text-left transition ${i === at ? 'border-terracotta-500 shadow-lg' : 'border-transparent hover:border-ink/30'}`}>
                <SafeImage src={`./${thumb.file}`} alt="" className="block aspect-[4/3] w-full object-cover" />
                {thumb.relation === 'ilustrasi' && <IllustrationBadge />}
                <span className="block grow p-2.5">
                  <span className="block font-display text-lg leading-tight">{p.name}</span>
                  {p.kind && <span className="mt-1 block text-xs opacity-70">{p.kind}</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}
