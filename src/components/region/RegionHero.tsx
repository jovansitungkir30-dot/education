/**
 * Page header of one area: its real administrative boundary laid over satellite imagery, a province locator,
 * and the area's landmark. Boundaries: geoBoundaries. Imagery: see scripts/header-images.py.
 */
import { useMemo, type ReactNode } from 'react';
import { DISTRICTS, fullName, type District } from '../../data/atlas';
import frames from '../../data/geo/header-frames.json';
import { substitute } from '../../data/fallbacks';
import type { MediaItem } from '../../data/media';
import SafeImage from './SafeImage';
import { svgPath } from '../../lib/geo';
import { href } from '../../lib/router';

const W = 1600;
const H = 1000;

type Frame = [west: number, south: number, east: number, north: number];

function pathIn(d: District, [w, s, e, n]: Frame) {
  return d.polygons
    .flatMap((p) => p.map((ring) => `M${ring.map(([lon, lat]) => `${(((lon - w) / (e - w)) * W).toFixed(1)},${(((n - lat) / (n - s)) * H).toFixed(1)}`).join('L')}Z`))
    .join('');
}

const bounds = (list: number[][]) => {
  const xs = list.map((c) => c[0]);
  const ys = list.map((c) => c[1]);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
};

function Locator({ id }: { id: string }) {
  const { paths, box } = useMemo(() => {
    const paths = DISTRICTS.map((d) => ({ id: d.id, type: d.type, d: svgPath(d) }));
    const nums = paths.flatMap((p) => [...p.d.matchAll(/(-?[\d.]+),(-?[\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]));
    const [x0, y0, x1, y1] = bounds(nums);
    return { paths, box: `${x0} ${y0} ${x1 - x0} ${y1 - y0}` };
  }, []);
  return (
    <svg viewBox={box} className="block h-full w-full" aria-hidden="true">
      {paths.map((p) => (
        <path key={p.id} d={p.d} fill={p.id === id ? '#e2c47c' : p.type === 'air' ? '#4f8fa8' : '#ffffff26'} stroke={p.id === id ? '#fff' : '#ffffff55'} strokeWidth={p.id === id ? 0.12 : 0.05} />
      ))}
    </svg>
  );
}

interface Props {
  district: District;
  eyebrow: string;
  lead: string;
  /** Short geographic characteristics shown as tags. */
  terrain: string[];
  landmark: { name: string; category: string; photo?: MediaItem };
  onLandmark: () => void;
  children: ReactNode;
}

export default function RegionHero({ district, eyebrow, lead, terrain, landmark, onLandmark, children }: Props) {
  const id = district.id;
  const frame = (frames as unknown as Record<string, Frame>)[id];
  const own = pathIn(district, frame);
  const picture = landmark.photo ?? substitute(id, `${landmark.name} ${landmark.category}`, new Set());
  // Neighbours whose own extent overlaps this frame.
  const around = DISTRICTS.filter((d) => {
    if (d.id === id) return false;
    const [x0, y0, x1, y1] = bounds(d.polygons.flatMap((p) => p[0]));
    return x1 > frame[0] && x0 < frame[2] && y1 > frame[1] && y0 < frame[3];
  });

  return (
    <header className="relative isolate overflow-hidden bg-forest-950 pt-18 text-ivory">
      <img src={`./headers/${id}.webp`} alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full scale-110 object-cover opacity-30 blur-2xl" />
      <div className="mx-auto grid w-full max-w-[96rem] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center">
        <div className="relative order-1 lg:order-2">
          <svg viewBox={`0 0 ${W} ${H}`} className="hero-map block w-full" role="img" aria-label={`Citra satelit dengan batas wilayah ${fullName(district)}`}>
            <image href={`./headers/${id}.webp`} width={W} height={H} preserveAspectRatio="none" />
            <path d={`M0 0H${W}V${H}H0Z${own}`} fillRule="evenodd" fill="#07120d" opacity="0.66" />
            {around.map((d) => (
              <path key={d.id} d={pathIn(d, frame)} fill={d.type === 'air' ? '#5fb4d433' : 'none'} stroke={d.type === 'air' ? '#8fd3ec' : '#f6f0e1'} strokeOpacity={d.type === 'air' ? 0.8 : 0.35} strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeDasharray={d.type === 'air' ? undefined : '3 4'} />
            ))}
            <path d={own} fill="none" stroke="#0a1812" strokeWidth="7" strokeOpacity="0.55" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
            <path d={own} className="hero-outline" fill="none" stroke="#e2c47c" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" pathLength={1} />
          </svg>
          <div className="pointer-events-none absolute top-3 right-3 size-24 rounded-md bg-forest-950/80 p-1.5 ring-1 ring-ivory/20 sm:size-32">
            <Locator id={id} />
          </div>
          <button type="button" onClick={onLandmark} className="group mx-5 mt-3 flex cursor-pointer items-center gap-3 rounded-lg bg-forest-950/88 p-2 pr-4 text-left ring-1 ring-gold-500/50 hover:ring-gold-300 sm:absolute sm:bottom-3 sm:left-3 sm:m-0 sm:max-w-[20rem]">
            <span className="relative shrink-0">
              <SafeImage src={`./${picture.file}`} alt="" loading="eager" className="size-16 rounded object-cover sm:size-20" />
              {picture.relation === 'ilustrasi' && <span className="absolute inset-x-0 bottom-0 rounded-b bg-forest-950/85 text-center text-[9px] font-extrabold tracking-wider text-gold-300 uppercase">Ilustrasi</span>}
            </span>
            <span className="min-w-0">
              <span className="block text-[10px] font-extrabold tracking-widest text-gold-300 uppercase">{landmark.category}</span>
              <span className="block font-display text-base leading-tight sm:text-lg">{landmark.name}</span>
              <span className="mt-0.5 block text-xs opacity-80 group-hover:underline">Jelajahi model 3D ↓</span>
            </span>
          </button>
        </div>
        <div className="relative order-2 px-5 pt-5 pb-8 sm:px-8 lg:order-1 lg:py-8">
          <a className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-gold-300 underline-offset-4 hover:underline" href={href('/explore')}>← Kembali ke peta</a>
          <p className="eyebrow mt-2 mb-0 opacity-75">{eyebrow}</p>
          <h1 className="display mt-2 mb-3 xl:text-7xl">{district.name}</h1>
          <p className="m-0 max-w-xl text-lg leading-relaxed">{lead}</p>
          <ul className="mt-4 mb-0 flex flex-wrap gap-2 p-0" aria-label="Ciri bentang alam">
            {terrain.map((t) => <li key={t} className="list-none rounded-full border border-ivory/30 bg-forest-950/60 px-3 py-1 text-xs font-bold">{t}</li>)}
          </ul>
          {children}
        </div>
      </div>
      <div className="weave" aria-hidden="true" />
    </header>
  );
}
