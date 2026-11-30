/**
 * What every game sees: a room of exhibits. It is drawn in 3D, or as a flat board when 3D is switched off,
 * unavailable, or fails. Games only deal with picking exhibits, so both views play the same.
 */
import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import type { Exhibit, Theme } from '../../../data/arena';
import type { Mark, Reaction } from '../../../three/arena/ArenaScene';
import { hasWebGL } from '../../../three/device';
import SafeImage from '../../region/SafeImage';

const ArenaScene = lazy(() => import('../../../three/arena/ArenaScene'));

const FLAT_KEY = 'ruangnusantara.arena.flat';
const remembered = () => {
  try {
    return localStorage.getItem(FLAT_KEY) === '1';
  } catch {
    return false;
  }
};

/** A failure while loading or drawing the 3D room switches to the flat board instead of blanking the page. */
class Guard extends Component<{ onFail: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export interface ArenaProps {
  theme: Theme;
  exhibits: Exhibit[];
  focus?: string | null;
  marks?: Record<string, Mark>;
  reaction?: Reaction | null;
  progress?: number;
  /** Show every name, none, or only the listed ids. */
  names?: boolean | string[];
  /** Text pinned to an object, e.g. a tag placed in the matching game. */
  pins?: Record<string, string>;
  spin?: boolean;
  /** Marks the buttons as places where a dragged tag can be dropped. */
  droppable?: boolean;
  onPick: (id: string) => void;
  children?: ReactNode;
}

const STATE_TEXT: Record<Mark, string> = { focus: 'sedang dipilih', right: 'benar', wrong: 'belum tepat', done: 'selesai', hint: 'disorot bantuan' };
const BUTTON: Record<Mark | 'idle', string> = {
  idle: 'border-gold-300 bg-forest-950/90 text-ivory',
  focus: 'border-ivory bg-gold-500 text-forest-950',
  right: 'border-ivory bg-emerald-600 text-white anim-pop',
  wrong: 'border-ivory bg-red-600 text-white anim-shake',
  done: 'border-forest-950 bg-gold-500 text-forest-950',
  hint: 'border-ivory bg-sky-300 text-forest-950 animate-pulse',
};

export default function Arena({ theme, exhibits, focus = null, marks = {}, reaction = null, progress = 0, names = false, pins = {}, spin = false, droppable = false, onPick, children }: ArenaProps) {
  const [flat, setFlat] = useState(() => !hasWebGL() || remembered());
  const [broken, setBroken] = useState(!hasWebGL());
  const [ready, setReady] = useState(false);
  const [resetKey, setReset] = useState(0);
  const markers = useRef<Record<string, HTMLElement | null>>({});
  useEffect(() => setReady(false), [flat]);

  const named = (id: string) => names === true || (Array.isArray(names) && names.includes(id));
  const labelFor = (e: Exhibit, i: number) => [`Objek ${i + 1}`, named(e.id) ? e.name : e.look, pins[e.id], marks[e.id] && STATE_TEXT[marks[e.id]]].filter(Boolean).join(', ');
  const toggle = () => {
    setFlat((f) => {
      try {
        localStorage.setItem(FLAT_KEY, f ? '0' : '1');
      } catch {
        /* The choice then lasts only for this visit. */
      }
      return !f;
    });
  };
  const fail = () => {
    setBroken(true);
    setFlat(true);
  };

  return (
    <div className="overflow-hidden rounded-xl bg-forest-950 text-ivory">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ivory/10 px-3 py-2 text-xs">
        <span className="font-semibold opacity-80" role="status">{broken ? '3D tidak dapat dimuat. Permainan tetap berjalan dalam mode 2D.' : flat ? 'Mode 2D' : 'Mode 3D · geser untuk memutar, ketuk objek atau nomornya'}</span>
        <span className="flex gap-2">
          {!flat && <button type="button" className="chip min-h-9 py-1 text-xs" onClick={() => setReset((n) => n + 1)}>Atur ulang kamera</button>}
          {!broken && <button type="button" className="chip min-h-9 py-1 text-xs" aria-pressed={flat} onClick={toggle}>Mode 2D</button>}
        </span>
      </div>

      {flat ? (
        <ul className={`m-0 grid gap-3 p-3 ${exhibits.length === 1 ? 'mx-auto max-w-md' : 'grid-cols-2 lg:grid-cols-3'}`}>
          {exhibits.map((e, i) => (
            <li key={e.id} className="list-none">
              <button
                type="button"
                ref={(el) => { markers.current[e.id] = el; }}
                data-drop={droppable ? e.id : undefined}
                data-exhibit={e.id}
                onClick={() => onPick(e.id)}
                aria-label={labelFor(e, i)}
                className={`relative flex h-full min-h-36 w-full cursor-pointer flex-col overflow-hidden rounded-lg border-2 text-left ${BUTTON[marks[e.id] ?? 'idle']}`}
              >
                {e.photo && <SafeImage src={`./${e.photo.file}`} alt="" className="aspect-[4/3] w-full object-cover" />}
                <span className="block grow p-2.5 text-sm">
                  <strong className="mr-1.5">{i + 1}.</strong>
                  {named(e.id) ? <strong>{e.name}</strong> : e.look}
                  {pins[e.id] && <span className="mt-1.5 block rounded bg-forest-950/80 px-2 py-1 text-xs font-semibold text-gold-300">{pins[e.id]}</span>}
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className={`relative ${exhibits.length === 1 ? 'h-[46dvh] min-h-[320px] lg:h-[32rem]' : 'h-[60dvh] min-h-[420px] lg:h-[34rem]'}`}>
          <Guard onFail={fail}>
            <Suspense fallback={null}>
              <ArenaScene theme={theme} exhibits={exhibits} focus={focus} marks={marks} reaction={reaction} progress={progress} spin={spin} resetKey={resetKey} markers={markers} onPick={onPick} onReady={() => setReady(true)} onLost={fail} />
            </Suspense>
          </Guard>
          {!ready && <div className="pointer-events-none absolute inset-0 grid place-items-center font-semibold" role="status">Menyiapkan ruang 3D…</div>}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {exhibits.map((e, i) => (
              <button
                key={e.id}
                type="button"
                ref={(el) => { markers.current[e.id] = el; }}
                data-drop={droppable ? e.id : undefined}
                data-exhibit={e.id}
                onClick={() => onPick(e.id)}
                aria-label={labelFor(e, i)}
                style={{ visibility: 'hidden' }}
                className="pointer-events-auto absolute top-0 left-0 flex max-w-[11rem] cursor-pointer flex-col items-center gap-1"
              >
                <span className={`grid size-11 place-items-center rounded-full border-2 text-base font-semibold shadow-xl ${BUTTON[marks[e.id] ?? 'idle']}`}>{marks[e.id] === 'done' || marks[e.id] === 'right' ? '✓' : i + 1}</span>
                {(named(e.id) || pins[e.id]) && (
                  <span className="rounded-md bg-forest-950/90 px-2 py-1 text-xs leading-tight font-semibold shadow">
                    {named(e.id) && <span className="block">{e.name}</span>}
                    {pins[e.id] && <span className="block text-gold-300">{pins[e.id]}</span>}
                  </span>
                )}
              </button>
            ))}
          </div>
          {children}
        </div>
      )}
    </div>
  );
}
