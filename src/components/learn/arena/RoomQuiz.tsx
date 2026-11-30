/**
 * Kuis Ruang: the final check, asked inside the room. Questions are answered by choosing a 3D object, by
 * judging a statement about the object the camera flies to, and in some rooms by listening or ordering steps.
 */
import { useState } from 'react';
import { SPECIAL, type Exhibit, type Topic } from '../../../data/arena';
import { INSTRUMENTS } from '../../../data/instruments';
import { play } from '../../../lib/instrumentAudio';
import { gameKey, quizKey, topicStatus } from '../../../lib/arenaProgress';
import { PASS_MARK, useProgress } from '../../../lib/progress';
import type { Mark, Reaction } from '../../../three/arena/ArenaScene';
import { shuffle } from '../questions';
import Arena from './Arena';
import { pointsFor } from './Hunt';
import { Board, Burst, Feedback, Hud } from './parts';

type Item =
  | { type: 'pick'; target: Exhibit; sound?: boolean; q: string }
  | { type: 'claim'; target: Exhibit; q: string }
  | { type: 'order'; q: string; steps: string[]; why: string };

function build(topic: Topic, round: number): Item[] {
  const mixed = shuffle(topic.exhibits, `quiz-${topic.id}-${round}`);
  const picks: Item[] = mixed.slice(0, 3).map((target) => ({ type: 'pick', target, q: target.ask }));
  const claims: Item[] = shuffle(topic.exhibits, `claim-${topic.id}-${round}`).slice(0, 3).map((target) => ({ type: 'claim', target, q: target.claim.text }));
  const list = [picks[0], claims[0], picks[1], claims[1], picks[2], claims[2]];
  const special = SPECIAL[topic.id];
  if (special?.kind === 'order') list.splice(3, 0, { type: 'order', q: special.q, steps: special.steps, why: special.why });
  if (special?.kind === 'sound') {
    const id = shuffle(special.targets, `sound-${round}`)[0];
    list.splice(3, 0, { type: 'pick', sound: true, target: topic.exhibits.find((e) => e.id === id)!, q: special.q });
  }
  return list;
}

const sample = (id: string) => {
  const parts = INSTRUMENTS.find((i) => i.id === id)!.parts;
  [0, 1, 2].forEach((n) => window.setTimeout(() => play(parts[n % parts.length].voice, parts[n % parts.length].pitch), n * 420));
};

export default function RoomQuiz({ topic, round, onAgain, onJump }: { topic: Topic; round: number; onAgain: () => void; onJump: (game: 'jelajah') => void }) {
  const { state, visit, recordScore } = useProgress();
  const [items] = useState(() => build(topic, round));
  const [room] = useState(() => shuffle(topic.exhibits, `quiz-room-${topic.id}-${round}`));
  const [started, setStarted] = useState(false);
  const [at, setAt] = useState(0);
  const [points, setPoints] = useState<number[]>([]);
  const [misses, setMisses] = useState<string[]>([]);
  const [helped, setHelped] = useState(false);
  const [outcome, setOutcome] = useState<null | 'right' | 'wrong'>(null);
  const [sequence, setSequence] = useState<number[]>([]);
  const [streak, setStreak] = useState(0);
  const [reaction, setReaction] = useState<Reaction | null>(null);
  const finished = at === items.length;
  const item = items[Math.min(at, items.length - 1)];
  const score = points.reduce((a, b) => a + b, 0);

  const react = (id: string, type: Reaction['type']) => setReaction((r) => ({ id, type, n: (r?.n ?? 0) + 1 }));
  const settle = (earned: number) => {
    setPoints([...points, earned]);
    setStreak((s) => (earned === 100 ? s + 1 : 0));
    setOutcome(earned > 0 ? 'right' : 'wrong');
  };

  const pick = (id: string) => {
    if (!started || finished || outcome || item.type !== 'pick') return;
    if (id === item.target.id) {
      react(id, 'right');
      settle(pointsFor(misses.length, helped));
    } else {
      react(id, 'wrong');
      if (!misses.includes(id)) setMisses([...misses, id]);
      setStreak(0);
    }
  };
  const judge = (value: boolean) => {
    if (item.type !== 'claim' || outcome) return;
    const right = value === item.target.claim.truth;
    react(item.target.id, right ? 'right' : 'wrong');
    settle(right ? 100 : 0);
  };
  const step = (i: number) => {
    if (item.type !== 'order' || outcome || sequence.includes(i)) return;
    if (i !== sequence.length) return setMisses([...misses, `${i}-${misses.length}`]);
    const next = [...sequence, i];
    setSequence(next);
    if (next.length === item.steps.length) settle(pointsFor(misses.length, false));
  };

  const advance = () => {
    setAt(at + 1);
    setMisses([]);
    setHelped(false);
    setOutcome(null);
    setSequence([]);
    if (at + 1 === items.length) {
      recordScore(quizKey(topic.id), Math.round((score / (items.length * 100)) * 100));
      visit('lesson', gameKey(topic.id, 'kuis'));
    }
  };

  const marks: Record<string, Mark> = {};
  let focus: string | null = null;
  if (started && !finished && item.type !== 'order') {
    if (item.type === 'claim') {
      focus = item.target.id;
      marks[item.target.id] = outcome ?? 'focus';
    } else if (outcome) {
      focus = item.target.id;
      marks[item.target.id] = 'right';
    } else {
      const lastMiss = misses[misses.length - 1];
      if (lastMiss) marks[lastMiss] = 'wrong';
      if (helped) marks[item.target.id] = 'hint';
    }
  }
  const revealed = finished ? topic.exhibits.map((e) => e.id) : item.type === 'claim' && started ? [item.target.id] : outcome && item.type === 'pick' ? [item.target.id] : [];
  const arena = <Arena theme={topic.theme} exhibits={room} focus={focus} marks={marks} reaction={reaction} progress={finished ? 1 : at / items.length} names={revealed} onPick={pick} />;

  if (!started) {
    const best = state.scores[quizKey(topic.id)];
    return (
      <Board room={arena}>
        <p className="eyebrow m-0 text-terracotta-700">Kuis Ruang</p>
        <h3 className="m-0 text-2xl">{items.length} tantangan di {topic.room}</h3>
        <ul className="m-0 list-disc pl-5 text-sm">
          <li>Jawab dengan mengetuk objek di ruangan.</li>
          <li>Nilai pernyataan saat kamera terbang ke sebuah objek.</li>
          {SPECIAL[topic.id]?.kind === 'sound' && <li>Satu tantangan memakai bunyi. Nyalakan suara perangkat.</li>}
          {SPECIAL[topic.id]?.kind === 'order' && <li>Satu tantangan menyusun langkah.</li>}
        </ul>
        <p className="m-0 text-sm">Raih {PASS_MARK}% untuk menuju lencana ruang ini.{best !== undefined && ` Nilai terbaik: ${best}%.`}</p>
        <button type="button" className="btn btn-terra" onClick={() => setStarted(true)}>Masuk ruang kuis →</button>
      </Board>
    );
  }

  if (finished) {
    const percent = Math.round((score / (items.length * 100)) * 100);
    const status = topicStatus(state, topic);
    const review = items.flatMap((x, i) => (points[i] < 100 && x.type !== 'order' ? [x.target] : []));
    return (
      <>
        <Hud done={items.length} total={items.length} score={score} label="Tantangan" />
        <Board room={arena}>
          <div role="status" className="relative flex flex-col gap-3">
            {percent >= PASS_MARK && <Burst />}
            <p className="eyebrow m-0 text-terracotta-700">Hasil Kuis Ruang</p>
            <p className="m-0 font-display text-5xl anim-pop">{percent}%</p>
            <p className="m-0">{percent === 100 ? 'Sempurna. Semua tepat pada percobaan pertama.' : percent >= PASS_MARK ? 'Bagus! Pemahamanmu tentang ruang ini kuat.' : 'Awal yang baik. Jelajahi lagi objek di bawah ini, lalu coba ulang.'}</p>
            <p className="m-0 text-sm">Tepat di percobaan pertama: {points.filter((p) => p === 100).length}/{items.length} · Penguasaan ruang: <strong>{status.mastery}% ({status.level})</strong></p>
            {status.complete && (
              <div className="anim-badge rounded-xl border-2 border-gold-700 bg-cream p-4 text-center">
                <span aria-hidden="true" className="text-4xl">🏅</span>
                <p className="m-0 font-display text-2xl">{topic.badge}</p>
                <p className="m-0 text-sm">Lencana diraih.</p>
              </div>
            )}
            {!status.complete && <p className="m-0 text-sm">Lencana “{topic.badge}”: objek {status.found}/{topic.exhibits.length}, permainan {status.done.length}/{status.games.length}, nilai kuis {status.best ?? 0}% (perlu {PASS_MARK}%).</p>}
            {review.length > 0 && (
              <div>
                <h4 className="m-0 mb-1 text-lg">Layak dipelajari lagi</h4>
                <ul className="m-0 p-0">{[...new Set(review)].map((e) => <li key={e.id} className="list-none border-t border-ink/15 py-2 text-sm"><strong>{e.name}. </strong>{e.praise}</li>)}</ul>
              </div>
            )}
            <button type="button" className="btn btn-terra" onClick={onAgain}>Ulangi kuis</button>
            <button type="button" className="btn btn-line" onClick={() => onJump('jelajah')}>Kembali menjelajah</button>
          </div>
        </Board>
      </>
    );
  }

  return (
    <>
      <Hud done={at + (outcome ? 1 : 0)} total={items.length} score={score} streak={streak} label="Tantangan" />
      <Board room={arena}>
        <div key={at} className="flex animate-[rise_0.35s_ease-out] flex-col gap-3">
          <p className="eyebrow m-0 text-terracotta-700">{item.type === 'order' ? 'Susun langkah' : item.type === 'claim' ? `Benar atau keliru? · ${item.target.name}` : item.sound ? 'Tebak bunyi' : 'Pilih di ruangan'}</p>
          <p className="m-0 font-display text-2xl leading-snug">{item.q}</p>

          {item.type === 'pick' && item.sound && <button type="button" className="btn btn-line" onClick={() => sample(item.target.id)}>♪ Putar bunyi (sintesis)</button>}
          {item.type === 'pick' && !outcome && <p className="m-0 text-sm opacity-75">Ketuk objek atau nomornya.</p>}

          {item.type === 'claim' && (
            <div className="grid grid-cols-2 gap-2">
              {[true, false].map((v) => (
                <button key={String(v)} type="button" disabled={!!outcome} onClick={() => judge(v)} className={`min-h-16 rounded-xl border-2 text-lg font-extrabold ${outcome && v === item.target.claim.truth ? 'anim-pop border-emerald-600 bg-emerald-50' : outcome ? 'border-ink/15 opacity-50' : 'cursor-pointer border-ink/25 bg-white hover:border-terracotta-500'}`}>
                  {v ? '👍 Benar' : '🤔 Keliru'}
                </button>
              ))}
            </div>
          )}

          {item.type === 'order' && (
            <ul className="m-0 space-y-2 p-0">
              {shuffle(item.steps.map((_, i) => i), `steps-${round}`).map((i) => {
                const placed = sequence.indexOf(i);
                return (
                  <li key={item.steps[i]} className="list-none">
                    <button type="button" disabled={placed >= 0} onClick={() => step(i)} className={`flex min-h-12 w-full items-center gap-3 rounded-lg border-2 px-3 py-2 text-left text-sm ${placed >= 0 ? 'anim-pop border-emerald-600 bg-emerald-50' : 'cursor-pointer border-ink/25 bg-white hover:border-terracotta-500'}`}>
                      <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-forest-900 font-extrabold text-gold-300">{placed >= 0 ? placed + 1 : '?'}</span>
                      {item.steps[i]}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          <div role="status" className="min-h-20">
            {outcome && item.type === 'pick' && <Feedback tone="right" title={`Tepat: ${item.target.name}`}>{item.target.praise}</Feedback>}
            {outcome && item.type === 'claim' && <Feedback tone={outcome} title={outcome === 'right' ? 'Penilaianmu tepat' : `Belum tepat. Pernyataan itu ${item.target.claim.truth ? 'benar' : 'keliru'}`}>{item.target.claim.why}</Feedback>}
            {outcome && item.type === 'order' && <Feedback tone="right" title="Urutannya pas">{item.why}</Feedback>}
            {!outcome && misses.length > 0 && (
              <Feedback key={misses.length} tone="wrong" title={item.type === 'order' ? 'Langkah itu belum waktunya' : 'Belum yang itu'}>
                {item.type === 'order' ? 'Pikirkan apa yang harus siap sebelum langkah tersebut.' : item.type === 'pick' ? (helped ? 'Jawabannya disorot biru. Ketuk untuk memastikan.' : item.sound ? 'Dengarkan lagi: apakah bunyinya panjang berdengung, pendek seperti kayu, atau seperti petikan?' : item.target.hint) : null}
              </Feedback>
            )}
          </div>

          {outcome && <button type="button" className="btn btn-terra" onClick={advance}>{at + 1 === items.length ? 'Lihat hasil' : 'Tantangan berikutnya →'}</button>}
          {!outcome && item.type === 'pick' && misses.length >= 2 && !helped && <button type="button" className="btn btn-line" onClick={() => setHelped(true)}>Minta bantuan (poin berkurang)</button>}
        </div>
      </Board>
    </>
  );
}
