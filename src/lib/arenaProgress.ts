/** How the 3D rooms use the site's one progress record. */
import { TOPICS, type Topic } from '../data/arena';
import type { ProgressState } from './progress';

export type GameId = 'jelajah' | 'buru' | 'pasangkan' | 'tebak' | 'rakit' | 'bagian' | 'kuis';

export const GAME_INFO: Record<GameId, { title: string; goal: string }> = {
  jelajah: { title: 'Jelajah', goal: 'Ketuk setiap objek, baca, lalu jawab pertanyaan mini.' },
  buru: { title: 'Buru Objek', goal: 'Temukan objek yang cocok dengan misi.' },
  pasangkan: { title: 'Pasangkan', goal: 'Seret label ke objek yang tepat.' },
  tebak: { title: 'Tebak 3D', goal: 'Putar satu objek, lalu kenali.' },
  rakit: { title: 'Rakit', goal: 'Dirikan rumah bagian demi bagian.' },
  bagian: { title: 'Cari Bagian', goal: 'Ketuk bagian model yang cocok dengan petunjuk.' },
  kuis: { title: 'Kuis Ruang', goal: 'Jawab langsung di dalam ruang 3D.' },
};

/** Extra games that only fit some rooms. */
const EXTRA: Record<string, GameId[]> = { arsitektur: ['rakit', 'bagian'], bunyi: ['bagian'], pamer: ['bagian'] };

export const gamesOf = (topic: Topic): GameId[] => ['jelajah', 'buru', 'pasangkan', 'tebak', ...(EXTRA[topic.id] ?? []), 'kuis'];

export const foundKey = (topic: string, exhibit: string) => `${topic}:${exhibit}`;
export const gameKey = (topic: string, game: GameId) => `arena-${topic}-${game}`;
export const quizKey = (topic: string) => `arena:${topic}`;

export function topicStatus(state: ProgressState, topic: Topic) {
  const found = topic.exhibits.filter((e) => state.visited.temuan.includes(foundKey(topic.id, e.id))).length;
  const games = gamesOf(topic);
  const done = games.filter((g) => state.visited.lesson.includes(gameKey(topic.id, g)));
  const best = state.scores[quizKey(topic.id)];
  const mastery = Math.round((found / topic.exhibits.length) * 30 + (done.length / games.length) * 40 + ((best ?? 0) / 100) * 30);
  return {
    found, done, games, best, mastery,
    complete: found === topic.exhibits.length && done.length === games.length && (best ?? 0) >= 70,
    level: mastery >= 85 && (best ?? 0) >= 70 ? 'Mahir' : mastery >= 55 ? 'Paham' : mastery > 0 ? 'Mengenal' : 'Belum mulai',
  };
}

export const arenaBadges = (state: ProgressState) =>
  TOPICS.map((t) => ({
    name: t.badge,
    how: `Di ${t.room}: temukan semua objek, selesaikan semua permainan, dan raih 70% atau lebih pada Kuis Ruang.`,
    earned: topicStatus(state, t).complete,
  }));
