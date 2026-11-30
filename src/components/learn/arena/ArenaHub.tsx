/** Arena 3D: choose a room, read its goals, then play its games in any order. Nothing is locked. */
import { useState } from 'react';
import { TOPICS, topicById, type Topic } from '../../../data/arena';
import { GAME_INFO, gamesOf, topicStatus, type GameId } from '../../../lib/arenaProgress';
import { useProgress } from '../../../lib/progress';
import { go } from '../../../lib/router';
import SourcesPanel from '../../credits/SourcesPanel';
import Assemble from '../lab/Assemble';
import FindPart from '../lab/FindPart';
import Arena from './Arena';
import Explore from './Explore';
import Guess from './Guess';
import Hunt from './Hunt';
import Match from './Match';
import RoomQuiz from './RoomQuiz';

const open = (topik: string, main?: string) => go('/learn', main ? { view: 'arena', topik, main } : { view: 'arena', topik });

const ICON: Record<string, string> = { arsitektur: '🏠', bunyi: '🥁', pamer: '🏺', kuliner: '🍲', lanskap: '🗺️' };

function RoomList() {
  const { state } = useProgress();
  const all = TOPICS.map((t) => ({ t, s: topicStatus(state, t) }));
  const sum = (pick: (x: (typeof all)[number]) => number) => all.reduce((n, x) => n + pick(x), 0);
  return (
    <>
      <dl className="mt-0 mb-5 grid grid-cols-3 gap-2 text-center sm:gap-3">
        {[
          ['Objek ditemukan', `${sum((x) => x.s.found)}/${sum((x) => x.t.exhibits.length)}`],
          ['Permainan selesai', `${sum((x) => x.s.done.length)}/${sum((x) => x.s.games.length)}`],
          ['Lencana ruang', `${all.filter((x) => x.s.complete).length}/${all.length}`],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl border border-ivory/20 bg-forest-800 p-3">
            <dt className="text-xs opacity-75">{label}</dt>
            <dd className="m-0 font-display text-2xl text-gold-300 sm:text-3xl">{value}</dd>
          </div>
        ))}
      </dl>
      <ul className="m-0 grid gap-4 p-0 md:grid-cols-2 xl:grid-cols-3">
        {all.map(({ t, s }) => (
          <li key={t.id} className="list-none">
            <button type="button" onClick={() => open(t.id)} className="group flex h-full w-full cursor-pointer flex-col rounded-2xl border-2 border-ivory/20 bg-forest-900 p-5 text-left transition hover:-translate-y-1 hover:border-gold-300">
              <span className="flex items-start justify-between gap-3">
                <span aria-hidden="true" className="text-4xl transition-transform group-hover:scale-110">{ICON[t.id]}</span>
                <span className="rounded-full border border-gold-700 px-3 py-1 text-xs font-extrabold text-gold-300">{s.complete ? '🏅 Lencana diraih' : s.level}</span>
              </span>
              <span className="eyebrow mt-3 block text-gold-300">{t.title}</span>
              <span className="block font-display text-2xl leading-tight">{t.room}</span>
              <span className="mt-2 block grow text-sm opacity-80">{t.intro}</span>
              <span className="mt-3 block text-xs font-bold">{t.exhibits.length} objek · {s.games.length} permainan · penguasaan {s.mastery}%</span>
              <span aria-hidden="true" className="mt-1.5 block h-2 overflow-hidden rounded-full bg-ivory/15"><span className="block h-full bg-gold-500 transition-[width] duration-700" style={{ width: `${s.mastery}%` }} /></span>
              <span className="btn btn-gold mt-4 self-start">{s.mastery ? 'Lanjutkan' : 'Masuk ruang'} →</span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

function Intro({ topic }: { topic: Topic }) {
  const { state } = useProgress();
  const status = topicStatus(state, topic);
  const [peek, setPeek] = useState<string | null>(null);
  return (
    <div className="grid items-start gap-3 xl:grid-cols-[minmax(0,1fr)_23rem]">
      <Arena theme={topic.theme} exhibits={topic.exhibits} focus={peek} marks={peek ? { [peek]: 'focus' } : {}} progress={status.mastery / 100} spin onPick={(id) => setPeek(peek === id ? null : id)} />
      <div className="paper rounded-xl p-5">
        <p className="eyebrow m-0 text-terracotta-700">Pengantar</p>
        <p className="mt-2 leading-relaxed">{topic.intro}</p>
        <h3 className="mb-2 text-xl">Yang akan kamu pelajari</h3>
        <ul className="m-0 list-disc space-y-1 pl-5 text-sm">{topic.goals.map((g) => <li key={g}>{g}</li>)}</ul>
        <button type="button" className="btn btn-terra mt-4 w-full" onClick={() => open(topic.id, 'jelajah')}>Mulai menjelajah →</button>
        <p className="mb-0 text-xs opacity-75">{topic.note}</p>
      </div>
    </div>
  );
}

function Room({ topic, game }: { topic: Topic; game: GameId | null }) {
  const { state } = useProgress();
  const status = topicStatus(state, topic);
  const games = gamesOf(topic);
  const [round, setRound] = useState(0);
  const [credits, setCredits] = useState(false);
  const photos = topic.exhibits.flatMap((e) => (e.photo ? [e.photo] : []));
  const references = [...new Set(topic.exhibits.flatMap((e) => e.sources))];
  const after = (g: GameId) => open(topic.id, games[games.indexOf(g) + 1] ?? 'kuis');
  const again = () => setRound((r) => r + 1);
  const props = { topic, round, onAgain: again };

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <button type="button" className="min-h-11 cursor-pointer text-sm font-bold text-gold-300 hover:underline" onClick={() => go('/learn', { view: 'arena' })}>← Keluar ke daftar ruang</button>
          <h2 className="m-0 text-3xl sm:text-4xl">{topic.room}</h2>
        </div>
        <button type="button" className="chip" onClick={() => setCredits(true)}>Sumber dan kredit foto</button>
      </div>
      <nav className="mb-4 flex gap-2 overflow-x-auto pb-1" aria-label="Permainan di ruang ini">
        <button type="button" className="chip" aria-pressed={!game} onClick={() => open(topic.id)}>Pengantar</button>
        {games.map((g) => <button key={g} type="button" className="chip" aria-pressed={game === g} onClick={() => open(topic.id, g)}>{status.done.includes(g) ? '✓ ' : ''}{GAME_INFO[g].title}</button>)}
      </nav>
      {game && <p className="mt-0 mb-3 text-sm opacity-85"><strong>Tujuan: </strong>{GAME_INFO[game].goal}</p>}

      {!game && <Intro topic={topic} />}
      {game === 'jelajah' && <Explore topic={topic} onDone={() => after('jelajah')} />}
      {game === 'buru' && <Hunt key={round} {...props} onDone={() => after('buru')} />}
      {game === 'pasangkan' && <Match key={round} {...props} onDone={() => after('pasangkan')} />}
      {game === 'tebak' && <Guess key={round} {...props} onDone={() => after('tebak')} />}
      {game === 'rakit' && <Assemble />}
      {game === 'bagian' && <FindPart topic={topic.id} />}
      {game === 'kuis' && <RoomQuiz key={round} {...props} onJump={(g) => open(topic.id, g)} />}

      <SourcesPanel open={credits} onClose={() => setCredits(false)} references={references} photos={photos} />
    </div>
  );
}

export default function ArenaHub({ params }: { params: URLSearchParams }) {
  const topic = topicById(params.get('topik'));
  if (!topic) return <RoomList />;
  const game = gamesOf(topic).find((g) => g === params.get('main')) ?? null;
  return <Room key={topic.id} topic={topic} game={game} />;
}
