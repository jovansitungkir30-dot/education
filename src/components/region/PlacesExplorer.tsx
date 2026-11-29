/** Image-led discovery of an area's places: pick a card, then read its story beside a large picture. */
import { useRef, useState } from 'react';
import type { Sight } from '../../data/area-content';
import { photoRef } from '../../data/media';
import { SourceLinks } from '../ui';
import { Figure } from './Lightbox';

export default function PlacesExplorer({ areaId, places }: { areaId: string; places: Sight[] }) {
  const [at, setAt] = useState(0);
  const detail = useRef<HTMLDivElement>(null);
  const x = places[at];
  const picture = photoRef(areaId, x.photo);

  const pick = (i: number) => {
    setAt(i);
    // On narrow screens the detail sits above the cards and may be out of view.
    if (window.matchMedia('(max-width: 63.99rem)').matches) detail.current?.scrollIntoView({ block: 'nearest' });
  };

  return (
    <>
      <div ref={detail} className="scroll-mt-34 overflow-hidden rounded-lg bg-forest-900 text-ivory lg:scroll-mt-24">
        <div className={`grid ${picture ? 'lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]' : ''}`}>
          {picture && (
            <div className="p-3 [&_figcaption]:text-ivory [&_figcaption_span]:!text-ivory">
              <Figure key={picture.file} item={picture} imgClass="aspect-[4/3] max-h-[28rem]" />
            </div>
          )}
          <div className="p-5 sm:p-7" aria-live="polite">
            {x.kind && <p className="eyebrow m-0 text-gold-300">{x.kind}</p>}
            <h3 className="mt-2 mb-1 text-3xl">{x.name}</h3>
            {x.where && <p className="mt-0 mb-3 text-sm opacity-80"><span aria-hidden="true">⌖ </span><span className="sr-only">Lokasi: </span>{x.where}</p>}
            <p className="mt-0 max-w-[60ch] leading-[1.75]">{x.text}<span className="[&_button]:!text-gold-300 [&_button:hover]:!bg-forest-700"><SourceLinks ids={x.sources} /></span></p>
            {x.why && <p className="mb-0 max-w-[60ch] border-l-2 border-gold-500 pl-3 leading-relaxed"><strong className="block text-xs tracking-wider text-gold-300 uppercase">Mengapa penting</strong>{x.why}</p>}
            {!picture && <p className="mt-4 mb-0 text-xs opacity-75">Belum ada foto berlisensi terbuka yang bisa kami pastikan untuk tempat ini.</p>}
          </div>
        </div>
      </div>
      <ul className="mt-4 mb-0 grid grid-cols-2 gap-3 p-0 sm:grid-cols-3 xl:grid-cols-4" aria-label="Daftar tempat">
        {places.map((p, i) => {
          const thumb = photoRef(areaId, p.photo);
          return (
            <li key={p.name} className="list-none">
              <button type="button" aria-pressed={i === at} onClick={() => pick(i)} className={`flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-md border-2 bg-white/70 text-left transition ${i === at ? 'border-terracotta-500 shadow-lg' : 'border-transparent hover:border-ink/30'}`}>
                {thumb
                  ? <img src={`./${thumb.file}`} alt="" loading="lazy" decoding="async" className="block aspect-[4/3] w-full object-cover" />
                  : <span aria-hidden="true" className="grid aspect-[4/3] w-full place-items-center bg-forest-800 px-2 text-center text-xs font-bold tracking-wider text-gold-300 uppercase">{p.kind ?? 'Tempat'}<br />tanpa foto</span>}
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
