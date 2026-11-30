/** "Cari di Model": read a clue, then tap the matching numbered dot on the 3D model. */
import { useState } from 'react';
import { ARTIFACTS, type Artifact } from '../../../data/artifacts';
import { gameKey } from '../../../lib/arenaProgress';
import { useProgress } from '../../../lib/progress';
import ArtifactViewer, { type ViewCommand } from '../../../three/ArtifactViewer';
import { shuffle } from '../questions';

/** Which models belong to which room. Each has at least three marked parts, so there is a real choice. */
const ROOMS: Record<string, string[]> = {
  arsitektur: ['rumah-bolon', 'siwaluh-jabu', 'omo-sebua'],
  bunyi: ['gondang'],
  pamer: ['ulos', 'sigale-gale', 'hombo-batu'],
};

function Search({ artifact, topic }: { artifact: Artifact; topic: string }) {
  const { visit } = useProgress();
  const [round, setRound] = useState(0);
  const order = shuffle(artifact.hotspots.map((_, i) => i), `${artifact.id}-${round}`);
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [wrong, setWrong] = useState(0);
  const [command, setCommand] = useState<ViewCommand>(null);
  const done = step === order.length;
  const target = done ? null : order[step];
  const solved = picked !== null && picked === target;

  const pick = (i: number) => {
    if (done || solved) return;
    setPicked(i);
    if (i !== target) setWrong((n) => n + 1);
  };
  const advance = () => {
    setPicked(null);
    setStep(step + 1);
    if (step + 1 === order.length) {
      visit('lesson', `lab-cari-${artifact.id}`);
      visit('lesson', gameKey(topic, 'bagian'));
    }
  };
  const restart = () => {
    setRound((r) => r + 1);
    setStep(0);
    setPicked(null);
    setWrong(0);
  };
  const turn = (type: 'left' | 'right' | 'in' | 'out') => setCommand((c) => ({ type, n: (c?.n ?? 0) + 1 }));

  return (
    <div className="grid overflow-hidden rounded-xl bg-forest-950 text-ivory xl:grid-cols-[minmax(0,1fr)_23rem]">
      <div className="relative h-[52dvh] min-h-[340px] xl:h-[36rem]">
        <ArtifactViewer artifact={artifact} hotspot={picked} onHotspot={pick} spin={false} command={command} showHotspots={!done} secret={!done} />
        <div className="absolute inset-x-2 bottom-2 flex justify-center gap-2">
          {([['left', '⟲', 'Putar ke kiri'], ['right', '⟳', 'Putar ke kanan'], ['in', '+', 'Perbesar'], ['out', '−', 'Perkecil']] as const).map(([type, icon, label]) => (
            <button key={type} type="button" aria-label={label} className="chip min-w-12 bg-forest-950/85 text-lg text-ivory" onClick={() => turn(type)}>{icon}</button>
          ))}
        </div>
      </div>
      <div className="paper flex flex-col gap-3 p-5">
        {done ? (
          <>
            <h3 className="m-0 text-2xl">Semua bagian ditemukan</h3>
            <p className="m-0 font-semibold">{wrong ? `${wrong} ketukan meleset.` : 'Tanpa satu pun ketukan meleset.'}</p>
            <ul className="m-0 p-0">
              {artifact.hotspots.map((h) => <li key={h.label} className="list-none border-t border-ink/15 py-2 text-sm"><strong className="block">{h.label}</strong>{h.text}</li>)}
            </ul>
            <button type="button" className="btn btn-terra" onClick={restart}>Main lagi</button>
          </>
        ) : (
          <>
            <p className="eyebrow m-0 text-terracotta-700">Petunjuk {step + 1} dari {order.length}</p>
            <p className="m-0 font-display text-2xl leading-snug">{artifact.hotspots[target!].text}</p>
            <p className="m-0 text-sm opacity-75">Ketuk nomor pada model yang cocok dengan petunjuk. Putar model kalau titiknya tertutup.</p>
            <div role="status" className="min-h-20">
              {picked !== null && (solved ? (
                <p className="m-0 rounded-md border-l-4 border-emerald-600 bg-emerald-50 px-3 py-2 text-sm"><strong>Tepat! </strong>Ini bagian “{artifact.hotspots[picked].label}”.</p>
              ) : (
                <p className="m-0 rounded-md border-l-4 border-red-600 bg-red-50 px-3 py-2 text-sm"><strong>Belum. </strong>Itu “{artifact.hotspots[picked].label}”. Coba titik lain.</p>
              ))}
            </div>
            {solved && <button type="button" className="btn btn-terra" onClick={advance}>{step + 1 === order.length ? 'Lihat rangkuman' : 'Petunjuk berikutnya →'}</button>}
          </>
        )}
      </div>
    </div>
  );
}

export default function FindPart({ topic }: { topic: string }) {
  const models = ROOMS[topic].map((m) => ARTIFACTS.find((a) => a.id === m)!);
  const [id, setId] = useState(models[0].id);
  const { state } = useProgress();
  return (
    <>
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Pilih model">
        {models.map((a) => (
          <button key={a.id} type="button" className="chip" aria-pressed={a.id === id} onClick={() => setId(a.id)}>
            {state.visited.lesson.includes(`lab-cari-${a.id}`) ? '✓ ' : ''}{a.name}
          </button>
        ))}
      </div>
      <Search key={id} topic={topic} artifact={models.find((a) => a.id === id)!} />
    </>
  );
}
