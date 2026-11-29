/** Shared photo viewer: uncropped picture with caption, credit, and provenance. Arrow keys move between items. */
import { useEffect, useRef, useState } from 'react';
import { RELATIONS, type MediaItem } from '../../data/media';

export function Attribution({ item }: { item: MediaItem }) {
  return (
    <span className="text-xs leading-snug opacity-75">
      Foto: <a className="underline" href={item.page} target="_blank" rel="noreferrer">{item.author}</a>,{' '}
      {item.licenseUrl ? <a className="underline" href={item.licenseUrl} target="_blank" rel="noreferrer">{item.license}</a> : item.license}, via Wikimedia Commons (ukuran diubah)
    </span>
  );
}

function Provenance({ item }: { item: MediaItem }) {
  return (
    <dl className="m-0 mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-xs">
      <dt className="font-bold">Jenis</dt><dd className="m-0">{RELATIONS[item.relation].label}. {RELATIONS[item.relation].hint}</dd>
      {item.place && <><dt className="font-bold">Tempat</dt><dd className="m-0">{item.place}</dd></>}
      <dt className="font-bold">Pengecekan</dt>
      <dd className="m-0">{item.verification === 'koordinat' ? 'Koordinat pada berkas berada di dalam wilayah ini.' : 'Berdasarkan keterangan pengunggah; tidak kami cek di lapangan.'}</dd>
    </dl>
  );
}

export default function Lightbox({ items, at, onChange }: { items: MediaItem[]; at: number | null; onChange: (i: number | null) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoomed, setZoomed] = useState(false);
  const current = at === null ? null : items[at];
  const step = (d: number) => at !== null && onChange((at + d + items.length) % items.length);

  useEffect(() => {
    setZoomed(false);
    if (current && !dialog.current!.open) dialog.current!.showModal();
  }, [current]);

  return (
    <dialog
      ref={dialog}
      aria-label="Foto diperbesar"
      onClose={() => onChange(null)}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}
      className="m-auto max-h-[94dvh] w-[min(94vw,66rem)] rounded-lg bg-forest-950 p-0 text-ivory backdrop:bg-black/85"
    >
      {current && (
        <div className="p-4">
          <div className="max-h-[62dvh] overflow-auto">
            <button type="button" className={`mx-auto block ${zoomed ? 'w-[180%] max-w-none cursor-zoom-out' : 'cursor-zoom-in'}`} onClick={() => setZoomed(!zoomed)} aria-label={zoomed ? 'Perkecil foto' : 'Perbesar rincian foto'}>
              <img src={`./${current.file}`} alt={current.alt} className={`mx-auto block ${zoomed ? 'w-full' : 'max-h-[60dvh] max-w-full'}`} />
            </button>
          </div>
          <p className="mt-3 mb-1" aria-live="polite">{current.alt}</p>
          <Attribution item={current} />
          <Provenance item={current} />
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {items.length > 1 && (
              <>
                <button type="button" className="btn btn-line" onClick={() => step(-1)}>← Sebelumnya</button>
                <button type="button" className="btn btn-line" onClick={() => step(1)}>Berikutnya →</button>
                <span className="text-sm tabular-nums">{at! + 1} / {items.length}</span>
              </>
            )}
            <button type="button" className="btn btn-gold ml-auto" onClick={() => dialog.current!.close()}>Tutup</button>
          </div>
        </div>
      )}
    </dialog>
  );
}

/** A captioned picture that opens in the viewer on its own. */
export function Figure({ item, className = '', imgClass = 'aspect-[4/3]' }: { item: MediaItem; className?: string; imgClass?: string }) {
  const [at, setAt] = useState<number | null>(null);
  return (
    <figure className={`m-0 ${className}`}>
      <button type="button" className="block w-full cursor-zoom-in overflow-hidden rounded-md bg-ink/10" onClick={() => setAt(0)} aria-label={`Perbesar foto: ${item.alt}`}>
        <img src={`./${item.file}`} alt={item.alt} loading="lazy" decoding="async" className={`block w-full object-cover transition-transform duration-500 hover:scale-[1.03] ${imgClass}`} />
      </button>
      <figcaption className="mt-2 border-l-2 border-gold-500 pl-3">
        <span className="block text-[11px] font-extrabold tracking-wider text-terracotta-700 uppercase">{RELATIONS[item.relation].label}</span>
        <span className="block text-sm leading-snug">{item.alt}</span>
        <Attribution item={item} />
      </figcaption>
      <Lightbox items={[item]} at={at} onChange={setAt} />
    </figure>
  );
}
