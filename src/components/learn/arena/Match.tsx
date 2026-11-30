/** Pasangkan: drag each label onto its object in the room, or tap the label and then the object. */
import { useState } from 'react';
import type { Topic } from '../../../data/arena';
import { gameKey } from '../../../lib/arenaProgress';
import { useProgress } from '../../../lib/progress';
import type { Mark, Reaction } from '../../../three/arena/ArenaScene';
import { shuffle } from '../questions';
import Arena from './Arena';
import { Board, Burst, Feedback, Hud } from './parts';
import { useDrag } from './useDrag';

export default function Match({ topic, round, onDone, onAgain }: { topic: Topic; round: number; onDone: () => void; onAgain: () => void }) {
  const { visit } = useProgress();
  const [room] = useState(() => shuffle(topic.exhibits, `match-room-${topic.id}-${round}`));
  const [tray] = useState(() => shuffle(topic.exhibits, `match-tray-${topic.id}-${round}`));
  const [matched, setMatched] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [slips, setSlips] = useState(0);
  const [last, setLast] = useState<{ ok: boolean; tag: string; target: string } | null>(null);
  const [reaction, setReaction] = useState<Reaction | null>(null);
  const finished = matched.length === topic.exhibits.length;

  const attempt = (tagOf: string, targetId: string) => {
    if (matched.includes(tagOf) || matched.includes(targetId)) return;
    const ok = tagOf === targetId;
    setReaction((r) => ({ id: targetId, type: ok ? 'right' : 'wrong', n: (r?.n ?? 0) + 1 }));
    setLast({ ok, tag: tagOf, target: targetId });
    setSelected(null);
    if (!ok) return setSlips((n) => n + 1);
    const next = [...matched, tagOf];
    setMatched(next);
    if (next.length === topic.exhibits.length) visit('lesson', gameKey(topic.id, 'pasangkan'));
  };
  const { drag, bind } = useDrag(attempt, (tag) => setSelected((s) => (s === tag ? null : tag)));

  const marks: Record<string, Mark> = Object.fromEntries(matched.map((id) => [id, 'done' as Mark]));
  if (last) marks[last.target] = last.ok ? 'right' : 'wrong';
  const pins = Object.fromEntries(matched.map((id) => [id, `✓ ${topic.exhibits.find((e) => e.id === id)!.tag}`]));
  const of = (id: string) => topic.exhibits.find((e) => e.id === id)!;

  return (
    <>
      <Hud done={matched.length} total={topic.exhibits.length} label="Pasangan cocok" />
      <Board
        room={<Arena theme={topic.theme} exhibits={room} marks={marks} reaction={reaction} progress={matched.length / topic.exhibits.length} names={topic.namesWhileMatching ? true : []} pins={pins} droppable onPick={(id) => selected && attempt(selected, id)} />}
      >
        <h3 className="m-0 text-2xl">{topic.matching}</h3>
        <p className="m-0 text-sm opacity-75">Bisa juga: ketuk satu label, lalu ketuk objeknya. Salah pasang: {slips}.</p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Label untuk dipasangkan">
          {tray.filter((e) => !matched.includes(e.id)).map((e) => (
            <button key={e.id} type="button" data-tag={e.id} aria-pressed={selected === e.id} {...bind(e.id)} className={`min-h-12 cursor-grab rounded-lg border-2 px-3 py-2 text-left text-sm font-semibold select-none ${selected === e.id ? 'border-terracotta-500 bg-cream shadow-lg' : 'border-ink/25 bg-white hover:border-terracotta-500'} ${drag?.item === e.id ? 'opacity-40' : ''}`}>
              <span aria-hidden="true" className="mr-1.5 opacity-50">⠿</span>{e.tag}
            </button>
          ))}
        </div>
        {selected && <p className="m-0 text-sm font-semibold" role="status">“{of(selected).tag}” dipilih. Sekarang ketuk objeknya.</p>}
        <div role="status" className="min-h-20">
          {last && (last.ok ? (
            <Feedback key={`ok-${last.tag}`} tone="right" title={`Cocok: ${of(last.target).name}`}>{of(last.target).praise}</Feedback>
          ) : (
            <Feedback key={`no-${slips}`} tone="wrong" title={`“${of(last.tag).tag}” bukan untuk objek itu`}>{of(last.tag).hint}</Feedback>
          ))}
        </div>
        <p className="m-0 text-xs opacity-70">{topic.note}</p>
        {finished && (
          <div className="relative flex flex-col gap-2">
            <Burst />
            <button type="button" className="btn btn-terra" onClick={onDone}>Lanjut ke permainan berikutnya →</button>
            <button type="button" className="btn btn-line" onClick={onAgain}>Acak dan main lagi</button>
          </div>
        )}
      </Board>
      {drag && <div className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-1/2 rotate-2 rounded-lg border-2 border-terracotta-500 bg-cream px-3 py-2 text-sm font-semibold text-ink shadow-2xl" style={{ left: drag.x, top: drag.y }}>{of(drag.item).tag}</div>}
    </>
  );
}
