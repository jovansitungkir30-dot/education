/** "Tebak Model": turn a mystery model around, then name it. */
import { useState } from 'react';
import { ARTIFACTS } from '../../../data/artifacts';
import { useProgress } from '../../../lib/progress';
import { href } from '../../../lib/router';
import ArtifactViewer from '../../../three/ArtifactViewer';
import { shuffle } from '../questions';

const ROUNDS = 5;
const nothing = () => {};

export default function GuessModel() {
  const { visit } = useProgress();
  const [game, setGame] = useState(() => Math.floor(Math.random() * 1e6));
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const deck = shuffle(ARTIFACTS, `deck-${game}`).slice(0, ROUNDS);
  const done = at === ROUNDS;
  const artifact = deck[Math.min(at, ROUNDS - 1)];
  const options = shuffle([artifact, ...shuffle(ARTIFACTS.filter((a) => a.id !== artifact.id), `w-${game}-${at}`).slice(0, 3)], `o-${game}-${at}`);

  const answer = (id: string) => {
    if (picked) return;
    setPicked(id);
    if (id === artifact.id) setScore((n) => n + 1);
  };
  const advance = () => {
    setPicked(null);
    setAt(at + 1);
    if (at + 1 === ROUNDS) visit('lesson', 'lab-tebak');
  };
  const restart = () => {
    setGame((g) => g + 1);
    setAt(0);
    setPicked(null);
    setScore(0);
  };

  if (done) {
    return (
      <div role="status" className="paper rounded-xl p-8 text-center sm:p-12">
        <p className="eyebrow m-0 text-terracotta-700">Selesai</p>
        <h3 className="mt-2 mb-2 text-4xl">Kamu menebak {score} dari {ROUNDS}</h3>
        <p className="mt-0 mb-5">{score === ROUNDS ? 'Mantap, semuanya tepat!' : 'Putaran berikutnya bisa memunculkan model yang berbeda.'}</p>
        <button type="button" className="btn btn-terra" onClick={restart}>Main lagi</button>
      </div>
    );
  }

  return (
    <div className="grid overflow-hidden rounded-xl bg-forest-950 text-ivory xl:grid-cols-[minmax(0,1fr)_23rem]">
      <div className="relative h-[52dvh] min-h-[340px] xl:h-[36rem]">
        <ArtifactViewer artifact={artifact} hotspot={null} onHotspot={nothing} spin command={null} showHotspots={false} secret={!picked} />
      </div>
      <div className="paper flex flex-col gap-3 p-5">
        <p className="eyebrow m-0 text-terracotta-700">Model {at + 1} dari {ROUNDS} · skor {score}</p>
        <h3 className="m-0 text-2xl">Model apa ini?</h3>
        <div className="grid gap-2" role="group" aria-label="Pilihan jawaban">
          {options.map((o) => {
            const right = picked && o.id === artifact.id;
            const bad = picked === o.id && o.id !== artifact.id;
            return (
              <button key={o.id} type="button" disabled={!!picked} onClick={() => answer(o.id)} className={`min-h-12 rounded-lg border-2 px-3 py-2 text-left text-sm font-extrabold ${right ? 'border-emerald-600 bg-emerald-50' : bad ? 'border-red-600 bg-red-50' : 'cursor-pointer border-ink/20 bg-white enabled:hover:border-terracotta-500'}`}>
                {right ? '✓ ' : bad ? '✗ ' : ''}{o.name}
              </button>
            );
          })}
        </div>
        <div role="status">
          {picked && (
            <p className="m-0 text-sm leading-relaxed"><strong>{picked === artifact.id ? 'Tepat! ' : `Ini ${artifact.name}. `}</strong>{artifact.origin}. {artifact.description}</p>
          )}
        </div>
        {picked && (
          <>
            <button type="button" className="btn btn-terra" onClick={advance}>{at + 1 === ROUNDS ? 'Lihat hasil' : 'Model berikutnya →'}</button>
            <a className="btn btn-line" href={href('/artefak', { id: artifact.id })}>Pelajari model ini →</a>
          </>
        )}
      </div>
    </div>
  );
}
