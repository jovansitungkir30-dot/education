/** Pick a dish or a practice, then explore it: picture, parts, and the order in which it happens. */
import { useState } from 'react';
import type { Link } from '../../data/area-content';
import { CUSTOMS, FOODS, type Custom, type CustomId, type Food, type FoodId } from '../../data/heritage';
import { customIllustration, foodIllustration, type Visual } from '../../data/fallbacks';
import { HERITAGE_PHOTOS } from '../../data/media';
import { KindTag, SourceLinks } from '../ui';
import { Figure } from './Lightbox';
import SafeImage, { IllustrationBadge } from './SafeImage';

/** Picture cards. */
function Picker({ ids, names, at, onPick, label }: { ids: string[]; names: string[]; at: number; onPick: (i: number) => void; label: string }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4" role="group" aria-label={label}>
      {ids.map((id, i) => {
        const photo = visualOf(id);
        return (
          <button key={id} type="button" aria-pressed={i === at} onClick={() => onPick(i)} className={`relative flex cursor-pointer flex-col overflow-hidden rounded-lg border-2 bg-white/70 text-left transition ${i === at ? 'border-terracotta-500 shadow-lg' : 'border-transparent hover:border-ink/30'}`}>
            <SafeImage src={`./${photo.file}`} alt="" className="block aspect-[4/3] w-full object-cover" />
            {photo.relation === 'ilustrasi' && <IllustrationBadge />}
            <span className="block grow px-2.5 py-2 text-sm leading-tight font-extrabold">{names[i]}</span>
          </button>
        );
      })}
    </div>
  );
}

function Steps({ title, steps }: { title: string; steps: string[] }) {
  const [at, setAt] = useState(0);
  return (
    <div className="mt-5">
      <h4 className="m-0 mb-2 text-lg">{title}</h4>
      <ol className="m-0 grid gap-2 p-0 sm:grid-cols-[repeat(auto-fit,minmax(8.5rem,1fr))]">
        {steps.map((s, i) => (
          <li key={s} className="list-none">
            <button type="button" aria-current={i === at ? 'step' : undefined} onClick={() => setAt(i)} className={`h-full w-full cursor-pointer rounded-md border-t-4 p-3 text-left text-sm ${i <= at ? 'border-terracotta-500 bg-cream' : 'border-ink/20 bg-white/50'}`}>
              <span className="block font-display text-2xl text-terracotta-700">{i + 1}</span>
              {s}
            </button>
          </li>
        ))}
      </ol>
      {at < steps.length - 1 && <button type="button" className="chip mt-2" onClick={() => setAt(at + 1)}>Langkah berikutnya →</button>}
    </div>
  );
}

const visualOf = (id: string): Visual => HERITAGE_PHOTOS[id] ?? (id in FOODS ? foodIllustration(id) : customIllustration(id));

function Picture({ id }: { id: string }) {
  const p = visualOf(id);
  return <Figure key={p.file} item={p} />;
}

function Shell({ id, name, children }: { id: string; name: string; children: React.ReactNode }) {
  return (
    <div className="mt-4 grid gap-6 border-t-2 border-ink/15 pt-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
      <div className="order-2 min-w-0 lg:order-1">
        <h3 className="mt-0 mb-2 text-3xl">{name}</h3>
        {children}
      </div>
      <div className="order-1 lg:order-2"><Picture id={id} /></div>
    </div>
  );
}

export function FoodExplorer({ links }: { links: Link<FoodId>[] }) {
  const [at, setAt] = useState(0);
  const [id] = links[at];
  const food: Food = FOODS[id];
  return (
    <>
      <Picker label="Pilih hidangan" at={at} onPick={setAt} ids={links.map((x) => x[0])} names={links.map((x) => FOODS[x[0]].name)} />
      <Shell key={id} id={id} name={food.name}>
        <p className="mt-0 text-sm font-bold">{food.from}</p>
        <p className="mt-0 max-w-[62ch] leading-[1.75]">{food.about}<SourceLinks ids={food.sources} /></p>
        {food.ingredients.length > 0 && (
          <>
            <h4 className="mt-4 mb-2 text-lg">Bahan utama</h4>
            <ul className="m-0 flex flex-wrap gap-2 p-0">
              {food.ingredients.map((x) => <li key={x} className="list-none rounded-full border border-ink/25 bg-white/60 px-3 py-1.5 text-sm font-semibold">{x}</li>)}
            </ul>
          </>
        )}
        {food.steps && <Steps title="Garis besar cara membuat" steps={food.steps} />}
        {food.context && <p className="mt-5 mb-0 max-w-[62ch] leading-[1.75]">{food.context}</p>}
      </Shell>
    </>
  );
}

export function CustomExplorer({ links }: { links: Link<CustomId>[] }) {
  const [at, setAt] = useState(0);
  const [id] = links[at];
  const c: Custom = CUSTOMS[id];
  return (
    <>
      <Picker label="Pilih tradisi" at={at} onPick={setAt} ids={links.map((x) => x[0])} names={links.map((x) => CUSTOMS[x[0]].name)} />
      <Shell key={id} id={id} name={c.name}>
        <p className="mt-0 flex flex-wrap items-center gap-2 text-sm font-bold">{(c.kind === 'folklore' || c.kind === 'interpretation') && <KindTag kind={c.kind} />} {c.community}</p>
        <p className="mt-2 max-w-[62ch] leading-[1.75]">{c.about}<SourceLinks ids={c.sources} /></p>
        {c.practice && <Steps title="Bagaimana berlangsung" steps={c.practice} />}
        {c.meaning && <p className="mt-5 mb-0 max-w-[62ch] leading-[1.75]"><strong>Makna. </strong>{c.meaning}</p>}
        {c.today && <p className="mt-3 mb-0 max-w-[62ch] leading-[1.75]"><strong>Kini. </strong>{c.today}</p>}
        {c.related && <p className="mt-3 mb-0 text-sm"><strong>Terkait:</strong> {c.related.join(', ')}</p>}
      </Shell>
    </>
  );
}
