/** Jelajah: open every object in the room, read about it, and try its mini question. */
import { useState } from 'react';
import type { Exhibit, Topic } from '../../../data/arena';
import { INSTRUMENTS } from '../../../data/instruments';
import { play } from '../../../lib/instrumentAudio';
import { foundKey, gameKey } from '../../../lib/arenaProgress';
import { useProgress } from '../../../lib/progress';
import type { Mark, Reaction } from '../../../three/arena/ArenaScene';
import { Figure } from '../../region/Lightbox';
import { SourceLinks } from '../../ui';
import Arena from './Arena';
import { Board, Feedback, Hud } from './parts';

function Mini({ exhibit, onRight, onWrong }: { exhibit: Exhibit; onRight: () => void; onWrong: () => void }) {
  const [wrong, setWrong] = useState<number[]>([]);
  const [solved, setSolved] = useState(false);
  const { mini } = exhibit;
  return (
    <section className="rounded-lg border-2 border-dashed border-ink/25 p-3">
      <p className="eyebrow m-0 text-terracotta-700">Pertanyaan mini</p>
      <p className="mt-1 mb-2 font-bold">{mini.q}</p>
      <div className="grid gap-2">
        {mini.options.map((o, i) => (
          <button
            key={o}
            type="button"
            disabled={solved || wrong.includes(i)}
            onClick={() => {
              if (i === mini.answer) { setSolved(true); onRight(); } else { setWrong([...wrong, i]); onWrong(); }
            }}
            className={`min-h-11 rounded-md border-2 px-3 py-2 text-left text-sm font-bold ${solved && i === mini.answer ? 'anim-pop border-emerald-600 bg-emerald-50' : wrong.includes(i) ? 'border-amber-600/50 opacity-55' : 'cursor-pointer border-ink/20 bg-white enabled:hover:border-terracotta-500'}`}
          >
            {o}
          </button>
        ))}
      </div>
      <div role="status" className="mt-2 empty:hidden">
        {solved ? <Feedback tone="right" title="Tepat!">{mini.why}</Feedback> : wrong.length > 0 ? <Feedback tone="wrong" title="Coba lagi">{mini.hint}</Feedback> : null}
      </div>
    </section>
  );
}

export default function Explore({ topic, onDone }: { topic: Topic; onDone: () => void }) {
  const { state, visit } = useProgress();
  const [open, setOpen] = useState<string | null>(null);
  const [reaction, setReaction] = useState<Reaction | null>(null);
  const found = topic.exhibits.filter((e) => state.visited.temuan.includes(foundKey(topic.id, e.id))).map((e) => e.id);
  const current = topic.exhibits.find((e) => e.id === open);
  const instrument = current?.model.kind === 'instrument' ? INSTRUMENTS.find((i) => i.id === current.id) : undefined;
  const react = (id: string, type: Reaction['type']) => setReaction((r) => ({ id, type, n: (r?.n ?? 0) + 1 }));

  const pick = (id: string) => {
    setOpen(id);
    if (!found.includes(id)) {
      visit('temuan', foundKey(topic.id, id));
      react(id, 'right');
      if (found.length + 1 === topic.exhibits.length) visit('lesson', gameKey(topic.id, 'jelajah'));
    }
  };

  const marks: Record<string, Mark> = Object.fromEntries(found.map((id) => [id, 'done' as Mark]));
  if (open) marks[open] = 'focus';
  const rest = topic.exhibits.find((e) => !found.includes(e.id) && e.id !== open);

  return (
    <>
      <Hud done={found.length} total={topic.exhibits.length} label="Objek ditemukan" />
      <Board room={<Arena theme={topic.theme} exhibits={topic.exhibits} focus={open} marks={marks} reaction={reaction} progress={found.length / topic.exhibits.length} names={found} spin onPick={pick} />}>
        {!current ? (
          <>
            <h3 className="m-0 text-2xl">Mulai menjelajah</h3>
            <p className="m-0">Ketuk objek atau tombol bernomor di ruangan. Setiap objek baru menyalakan lentera dan menambah poin.</p>
            {found.length === topic.exhibits.length && <button type="button" className="btn btn-terra" onClick={onDone}>Lanjut ke permainan berikutnya →</button>}
          </>
        ) : (
          <div key={current.id} className="flex animate-[rise_0.35s_ease-out] flex-col gap-3" aria-live="polite">
            <h3 className="m-0 text-2xl">{current.name}</h3>
            {current.photo && <Figure key={current.photo.file} item={current.photo} />}
            <div>
              <p className="m-0 leading-relaxed">{current.info}</p>
              <SourceLinks ids={current.sources} />
            </div>
            {instrument && (
              <div>
                <button type="button" className="btn btn-line" onClick={() => instrument.parts.slice(0, 5).forEach((p, i) => window.setTimeout(() => play(p.voice, p.pitch), i * 260))}>♪ Bunyikan contoh</button>
                <p className="mt-1.5 mb-0 text-xs opacity-75">Bunyi sintesis. Model di ruangan juga bisa diketuk bagiannya.</p>
              </div>
            )}
            <Mini key={`mini-${current.id}`} exhibit={current} onRight={() => react(current.id, 'right')} onWrong={() => react(current.id, 'wrong')} />
            <div className="flex flex-wrap gap-2">
              {rest ? <button type="button" className="btn btn-line" onClick={() => pick(rest.id)}>Objek berikutnya →</button> : <button type="button" className="btn btn-terra" onClick={onDone}>Lanjut ke permainan berikutnya →</button>}
              <button type="button" className="btn btn-line" onClick={() => setOpen(null)}>Lihat seluruh ruang</button>
            </div>
          </div>
        )}
      </Board>
    </>
  );
}
