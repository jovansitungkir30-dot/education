/** Buru Objek: read a mission, then find the object it describes. Names are hidden. */
import { useState } from 'react';
import type { Topic } from '../../../data/arena';
import { gameKey } from '../../../lib/arenaProgress';
import { useProgress } from '../../../lib/progress';
import type { Mark, Reaction } from '../../../three/arena/ArenaScene';
import { shuffle } from '../questions';
import Arena from './Arena';
import { Board, Burst, Feedback, Hud } from './parts';

/** Points fall with each miss, and help costs more. */
export const pointsFor = (misses: number, helped: boolean) => (helped ? 25 : misses === 0 ? 100 : misses === 1 ? 60 : 30);

export default function Hunt({ topic, round, onDone, onAgain }: { topic: Topic; round: number; onDone: () => void; onAgain: () => void }) {
  const { visit } = useProgress();
  const [room] = useState(() => shuffle(topic.exhibits, `room-${topic.id}-${round}`));
  const [queue] = useState(() => shuffle(topic.exhibits, `queue-${topic.id}-${round}`));
  const [at, setAt] = useState(0);
  const [misses, setMisses] = useState<string[]>([]);
  const [helped, setHelped] = useState(false);
  const [solved, setSolved] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [reaction, setReaction] = useState<Reaction | null>(null);
  const finished = at === queue.length;
  const target = queue[Math.min(at, queue.length - 1)];
  const earlier = queue.slice(0, at).map((e) => e.id);

  const pick = (id: string) => {
    if (finished || solved || earlier.includes(id)) return;
    const right = id === target.id;
    setReaction((r) => ({ id, type: right ? 'right' : 'wrong', n: (r?.n ?? 0) + 1 }));
    if (right) {
      setSolved(true);
      setScore((s) => s + pointsFor(misses.length, helped));
      setStreak((s) => (misses.length || helped ? 0 : s + 1));
    } else {
      if (!misses.includes(id)) setMisses([...misses, id]);
      setStreak(0);
    }
  };
  const advance = () => {
    setAt(at + 1);
    setMisses([]);
    setHelped(false);
    setSolved(false);
    if (at + 1 === queue.length) visit('lesson', gameKey(topic.id, 'buru'));
  };

  const marks: Record<string, Mark> = Object.fromEntries(earlier.map((id) => [id, 'done' as Mark]));
  if (!finished) {
    const last = misses[misses.length - 1];
    if (solved) marks[target.id] = 'right';
    else {
      if (last) marks[last] = 'wrong';
      if (helped) marks[target.id] = 'hint';
    }
  }

  return (
    <>
      <Hud done={at + (solved ? 1 : 0)} total={queue.length} score={score} streak={streak} label="Misi selesai" />
      <Board room={<Arena theme={topic.theme} exhibits={room} focus={solved ? target.id : null} marks={marks} reaction={reaction} progress={at / queue.length} names={solved ? [...earlier, target.id] : earlier} onPick={pick} />}>
        {finished ? (
          <div role="status" className="relative flex flex-col gap-3 text-center">
            <Burst />
            <p className="eyebrow m-0 text-terracotta-700">Semua misi selesai</p>
            <p className="m-0 font-display text-4xl">★ {score}</p>
            <p className="m-0 text-sm">dari {queue.length * 100} poin permainan</p>
            <button type="button" className="btn btn-terra" onClick={onDone}>Lanjut ke permainan berikutnya →</button>
            <button type="button" className="btn btn-line" onClick={onAgain}>Main lagi dengan susunan baru</button>
          </div>
        ) : (
          <>
            <p className="eyebrow m-0 text-terracotta-700">Misi {at + 1} dari {queue.length}</p>
            <p key={target.id} className="m-0 animate-[rise_0.35s_ease-out] font-display text-2xl leading-snug">{target.clue}</p>
            <p className="m-0 text-sm opacity-75">Ketuk objeknya di ruangan.</p>
            <div role="status" className="min-h-24">
              {solved ? (
                <Feedback tone="right" title={`Ditemukan: ${target.name}`}>{target.praise}</Feedback>
              ) : misses.length > 0 ? (
                <Feedback key={misses.length} tone="wrong" title="Belum yang itu">{helped ? 'Objek yang disorot biru adalah jawabannya. Ketuk untuk memastikan.' : target.hint}</Feedback>
              ) : null}
            </div>
            {solved && <button type="button" className="btn btn-terra" onClick={advance}>{at + 1 === queue.length ? 'Lihat hasil' : 'Misi berikutnya →'}</button>}
            {!solved && misses.length >= 2 && !helped && <button type="button" className="btn btn-line" onClick={() => setHelped(true)}>Minta bantuan (poin berkurang)</button>}
          </>
        )}
      </Board>
    </>
  );
}
