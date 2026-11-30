/** Hands-on 3D games. Loaded only when the tab is opened, so the other learning views stay light. */
import { go } from '../../../lib/router';
import Assemble from './Assemble';
import FindPart from './FindPart';
import GuessModel from './GuessModel';

const GAMES = [
  { id: 'rakit', title: 'Rakit Rumah', blurb: 'Dirikan rumah adat, bagian demi bagian.', Play: Assemble },
  { id: 'cari', title: 'Cari di Model', blurb: 'Baca petunjuk, lalu ketuk bagiannya.', Play: FindPart },
  { id: 'tebak', title: 'Tebak Model', blurb: 'Putar model misteri dan tebak namanya.', Play: GuessModel },
];

export default function Lab3D({ game }: { game: string | null }) {
  const current = GAMES.find((g) => g.id === game) ?? GAMES[0];
  return (
    <>
      <div className="mb-5 grid gap-3 sm:grid-cols-3" role="group" aria-label="Pilih permainan">
        {GAMES.map((g) => (
          <button key={g.id} type="button" aria-pressed={g.id === current.id} onClick={() => go('/learn', { view: 'lab', main: g.id })} className={`cursor-pointer rounded-xl border-2 p-4 text-left transition ${g.id === current.id ? 'border-gold-300 bg-forest-800' : 'border-ivory/20 hover:border-ivory/60'}`}>
            <span className="block font-display text-2xl text-gold-300">{g.title}</span>
            <span className="mt-1 block text-sm opacity-85">{g.blurb}</span>
          </button>
        ))}
      </div>
      <current.Play />
    </>
  );
}
