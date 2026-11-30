/** Tebak 3D: inspect one unnamed object from every side, ask for clues, then identify it. */
import { useState } from 'react';
import type { Topic } from '../../../data/arena';
import { gameKey } from '../../../lib/arenaProgress';
import { useProgress } from '../../../lib/progress';
import type { Reaction } from '../../../three/arena/ArenaScene';
import { shuffle } from '../questions';
import Arena from './Arena';
import { Board, Burst, Feedback, Hud } from './parts';

const ROUNDS = 4;

export default function Guess({ topic, round, onDone, onAgain }: { topic: Topic; round: number; onDone: () => void; onAgain: () => void }) {
  const { visit } = useProgress();
  const [deck] = useState(() => shuffle(topic.exhibits, `guess-${topic.id}-${round}`).slice(0, ROUNDS));
  const [at, setAt] = useState(0);
  const [wrong, setWrong] = useState<string[]>([]);
  const [clues, setClues] = useState(0);
  const [solved, setSolved] = useState(false);
  const [score, setScore] = useState(0);
  const [reaction, setReaction] = useState<Reaction | null>(null);
  const finished = at === deck.length;
  const target = deck[Math.min(at, deck.length - 1)];
  const options = shuffle([target, ...shuffle(topic.exhibits.filter((e) => e.id !== target.id), `d-${round}-${at}`).slice(0, 3)], `o-${round}-${at}`);
  const hints = [target.look, target.hint];

  const answer = (id: string) => {
    const right = id === target.id;
    setReaction((r) => ({ id: target.id, type: right ? 'right' : 'wrong', n: (r?.n ?? 0) + 1 }));
    if (!right) return setWrong([...wrong, id]);
    setSolved(true);
    setScore((s) => s + Math.max(25, 100 - wrong.length * 35 - clues * 15));
  };
  const advance = () => {
    setAt(at + 1);
    setWrong([]);
    setClues(0);
    setSolved(false);
    setReaction(null);
    if (at + 1 === deck.length) visit('lesson', gameKey(topic.id, 'tebak'));
  };

  return (
    <>
      <Hud done={at + (solved ? 1 : 0)} total={deck.length} score={score} label="Objek dikenali" />
      <Board room={<Arena key={target.id} theme={topic.theme} exhibits={[target]} reaction={reaction} progress={at / deck.length} names={solved} marks={solved ? { [target.id]: 'right' } : {}} spin={!solved} onPick={() => {}} />}>
        {finished ? (
          <div role="status" className="relative flex flex-col gap-3 text-center">
            <Burst />
            <p className="eyebrow m-0 text-terracotta-700">Selesai</p>
            <p className="m-0 font-display text-4xl">★ {score}</p>
            <p className="m-0 text-sm">dari {deck.length * 100} poin permainan</p>
            <button type="button" className="btn btn-terra" onClick={onDone}>Lanjut ke permainan berikutnya →</button>
            <button type="button" className="btn btn-line" onClick={onAgain}>Main lagi</button>
          </div>
        ) : (
          <>
            <p className="eyebrow m-0 text-terracotta-700">Objek {at + 1} dari {deck.length}</p>
            <h3 className="m-0 text-2xl">{topic.id === 'kuliner' ? 'Sajian apa ini?' : 'Apa ini?'}</h3>
            <p className="m-0 text-sm opacity-75">Putar dan perbesar objek untuk memeriksanya.</p>
            <div className="grid gap-2" role="group" aria-label="Pilihan jawaban">
              {options.map((o) => (
                <button key={o.id} type="button" disabled={solved || wrong.includes(o.id)} onClick={() => answer(o.id)} className={`min-h-12 rounded-lg border-2 px-3 py-2 text-left text-sm font-extrabold ${solved && o.id === target.id ? 'anim-pop border-emerald-600 bg-emerald-50' : wrong.includes(o.id) ? 'border-amber-600/50 line-through opacity-55' : 'cursor-pointer border-ink/20 bg-white enabled:hover:border-terracotta-500'}`}>
                  {o.name}
                </button>
              ))}
            </div>
            <div role="status" className="min-h-16">
              {solved ? <Feedback tone="right" title="Tepat!">{target.praise}</Feedback> : wrong.length > 0 ? <Feedback key={wrong.length} tone="wrong" title="Belum tepat, amati lagi">{hints[Math.min(wrong.length - 1, hints.length - 1)]}</Feedback> : null}
              {!solved && clues > 0 && <p className="mt-2 mb-0 text-sm"><strong>Petunjuk: </strong>{hints.slice(0, clues).join(' ')}</p>}
            </div>
            {solved ? (
              <button type="button" className="btn btn-terra" onClick={advance}>{at + 1 === deck.length ? 'Lihat hasil' : 'Objek berikutnya →'}</button>
            ) : (
              clues < hints.length && <button type="button" className="btn btn-line" onClick={() => setClues(clues + 1)}>Buka petunjuk (−15 poin)</button>
            )}
          </>
        )}
      </Board>
    </>
  );
}
