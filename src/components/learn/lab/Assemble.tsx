/** "Rakit Rumah": choose pieces in an order in which each one has something to rest on. */
import { useState } from 'react';
import { ARTIFACTS } from '../../../data/artifacts';
import { useProgress } from '../../../lib/progress';
import { href } from '../../../lib/router';
import AssemblyScene from '../../../three/AssemblyScene';
import { BUILD_PARTS, type BuildId } from '../../../three/models';
import { FactBlock } from '../../ui';
import { shuffle } from '../questions';

const HOUSES = Object.keys(BUILD_PARTS) as BuildId[];
const nameOf = (id: BuildId) => ARTIFACTS.find((a) => a.id === id)!.name;

function Bench({ model }: { model: BuildId }) {
  const parts = BUILD_PARTS[model];
  const { visit } = useProgress();
  const [placed, setPlaced] = useState<string[]>([]);
  const [slips, setSlips] = useState(0);
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);
  const [round, setRound] = useState(0);
  const tray = shuffle(parts, `${model}-${round}`);
  const done = placed.length === parts.length;
  const artifact = ARTIFACTS.find((a) => a.id === model)!;

  const place = (id: string) => {
    const part = parts.find((p) => p.id === id)!;
    const missing = part.needs.find((n) => !placed.includes(n));
    if (missing) {
      setSlips((n) => n + 1);
      setNote({ ok: false, text: `${part.name} belum punya tumpuan. Pasang ${parts.find((p) => p.id === missing)!.name.toLowerCase()} dulu.` });
      return;
    }
    const next = [...placed, id];
    setPlaced(next);
    setNote({ ok: true, text: `${part.name} terpasang. ${part.role}` });
    if (next.length === parts.length) visit('lesson', `lab-rakit-${model}`);
  };
  const restart = () => {
    setPlaced([]);
    setSlips(0);
    setNote(null);
    setRound((r) => r + 1);
  };

  return (
    <div className="grid overflow-hidden rounded-xl bg-forest-950 text-ivory xl:grid-cols-[minmax(0,1fr)_23rem]">
      <div className="relative h-[52dvh] min-h-[340px] xl:h-[38rem]">
        <AssemblyScene model={model} placed={placed} done={done} />
        <div className="pointer-events-none absolute inset-x-3 top-3">
          <div className="h-2.5 overflow-hidden rounded-full bg-ivory/20" role="progressbar" aria-label="Bagian terpasang" aria-valuemin={0} aria-valuemax={parts.length} aria-valuenow={placed.length}>
            <div className="h-full bg-gold-500 transition-[width] duration-500" style={{ width: `${(placed.length / parts.length) * 100}%` }} />
          </div>
        </div>
      </div>
      <div className="paper flex flex-col gap-3 p-5">
        <h3 className="m-0 text-2xl">{done ? 'Rumahnya berdiri!' : 'Bagian mana berikutnya?'}</h3>
        <p className="m-0 text-sm font-bold">{placed.length}/{parts.length} terpasang · {slips} salah pasang</p>
        <p role="status" className={`m-0 min-h-14 rounded-md border-l-4 px-3 py-2 text-sm ${!note ? 'border-ink/20 bg-white/60' : note.ok ? 'border-emerald-600 bg-emerald-50' : 'border-red-600 bg-red-50'}`}>
          {note?.text ?? 'Mulai dari bagian yang bisa berdiri sendiri.'}
        </p>
        {!done && (
          <div className="grid grid-cols-2 gap-2" role="group" aria-label="Pilih bagian">
            {tray.map((p) => {
              const on = placed.includes(p.id);
              return (
                <button key={p.id} type="button" disabled={on} onClick={() => place(p.id)} className={`min-h-14 cursor-pointer rounded-lg border-2 px-3 py-2 text-sm font-extrabold ${on ? 'cursor-default border-emerald-700/30 bg-emerald-50 opacity-60' : 'border-ink/20 bg-white hover:border-terracotta-500'}`}>
                  {on ? '✓ ' : ''}{p.name}
                </button>
              );
            })}
          </div>
        )}
        {done && (
          <>
            <p className="m-0 font-display text-xl">{artifact.name}</p>
            <FactBlock item={artifact.history} />
            <FactBlock item={artifact.significance} />
            <a className="btn btn-line" href={href('/artefak', { id: model })}>Pelajari di ruang artefak →</a>
          </>
        )}
        <button type="button" className={`btn ${done ? 'btn-terra' : 'btn-line'}`} onClick={restart}>Bongkar dan ulangi</button>
        <p className="m-0 text-xs opacity-70">Urutan mengikuti tumpuan pada model sederhana ini, bukan tata cara membangun menurut adat.</p>
      </div>
    </div>
  );
}

export default function Assemble() {
  const [model, setModel] = useState<BuildId>(HOUSES[0]);
  const { state } = useProgress();
  return (
    <>
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Pilih rumah">
        {HOUSES.map((id) => (
          <button key={id} type="button" className="chip" aria-pressed={id === model} onClick={() => setModel(id)}>
            {state.visited.lesson.includes(`lab-rakit-${id}`) ? '✓ ' : ''}{nameOf(id)}
          </button>
        ))}
      </div>
      <Bench key={model} model={model} />
    </>
  );
}
