import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { fetchProgress, saveProgress, signOut, useCloudSession } from './supabase';

/** 'warisan' counts discovery points opened inside dioramas; 'temuan' counts objects found in the 3D learning rooms. */
export type Kind = 'region' | 'artifact' | 'story' | 'gallery' | 'lesson' | 'warisan' | 'temuan';

export interface ProgressState {
  visited: Record<Kind, string[]>;
  /** Best quiz score per module, as a percentage. */
  scores: Record<string, number>;
  name: string;
}

export const POINTS: Record<Kind, number> = { region: 20, artifact: 15, story: 15, gallery: 5, lesson: 10, warisan: 5, temuan: 5 };
export const PASS_MARK = 70;
export const QUIZ_POINTS = 50;

/** Progress of a visitor who is not signed in. Each account gets its own key, so accounts never mix. */
const KEY = 'ruangnusantara.progress.v1';
const keyOf = (owner: string | null) => (owner ? `${KEY}.${owner}` : KEY);
/** Marks account progress that has not reached the server yet. */
const dirtyOf = (owner: string) => `${keyOf(owner)}.unsaved`;

const empty = (): ProgressState => ({
  visited: { region: [], artifact: [], story: [], gallery: [], lesson: [], warisan: [], temuan: [] },
  scores: {},
  name: '',
});

/** Fills in anything missing, so that older or partial records stay usable. */
function complete(raw: Partial<ProgressState> | null | undefined): ProgressState {
  const base = empty();
  if (!raw) return base;
  const visited = { ...base.visited };
  for (const k of Object.keys(visited) as Kind[]) if (Array.isArray(raw.visited?.[k])) visited[k] = raw.visited[k];
  return { visited, scores: { ...raw.scores }, name: typeof raw.name === 'string' ? raw.name : '' };
}

const storage = {
  get: (k: string) => {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set: (k: string, v: string | null) => {
    try {
      if (v === null) localStorage.removeItem(k);
      else localStorage.setItem(k, v);
    } catch {
      /* Storage unavailable: progress stays in memory for this visit. */
    }
  },
};

function load(owner: string | null): ProgressState {
  try {
    return complete(JSON.parse(storage.get(keyOf(owner)) ?? 'null'));
  } catch {
    return empty();
  }
}

/** Keeps everything found in either record, and the better score. */
export function merge(a: ProgressState, b: ProgressState): ProgressState {
  const out = complete(a);
  for (const k of Object.keys(out.visited) as Kind[]) out.visited[k] = [...new Set([...a.visited[k], ...b.visited[k]])];
  for (const [id, score] of Object.entries(b.scores)) out.scores[id] = Math.max(score, out.scores[id] ?? 0);
  out.name ||= b.name;
  return out;
}

const isEmpty = (s: ProgressState) => !s.name && !Object.keys(s.scores).length && Object.values(s.visited).every((list) => !list.length);

/** How account progress stands with the server. 'local' means nobody is signed in. */
export type SyncStatus = 'local' | 'loading' | 'saved' | 'saving' | 'error';

/** Area and room quizzes use prefixed ids ("diorama:", "arena:") and do not count as passed modules. */
export const passedModules = (s: ProgressState) => Object.keys(s.scores).filter((id) => !id.includes(':') && s.scores[id] >= PASS_MARK);

export const totalPoints = (s: ProgressState) =>
  (Object.keys(POINTS) as Kind[]).reduce((sum, k) => sum + s.visited[k].length * POINTS[k], 0) +
  passedModules(s).length * QUIZ_POINTS;

interface Ctx {
  state: ProgressState;
  points: number;
  visit: (kind: Kind, id: string) => void;
  recordScore: (moduleId: string, pct: number) => void;
  setName: (name: string) => void;
  reset: () => void;
  sync: SyncStatus;
  /** Tries the server again after a failure. */
  retry: () => void;
  /** Saves anything still waiting, then signs out of the account. */
  leaveAccount: () => Promise<void>;
}

const ProgressContext = createContext<Ctx | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const session = useCloudSession();
  const owner = session?.userId ?? null;
  // The record and whose it is travel together, so one account's progress is never written under another's key.
  const [record, setRecord] = useState(() => ({ owner, data: load(owner) }));
  const [sync, setSync] = useState<SyncStatus>(owner ? 'loading' : 'local');
  const [attempt, setAttempt] = useState(0);
  /** True once the server copy of this account has been read. Nothing is uploaded before that. */
  const ready = useRef(false);
  const lastSaved = useRef('');
  const latest = useRef(record);
  latest.current = record;
  const state = record.data;

  const update = useCallback((change: (s: ProgressState) => ProgressState) => {
    setRecord((r) => {
      const data = change(r.data);
      if (data === r.data) return r;
      if (r.owner) storage.set(dirtyOf(r.owner), '1');
      return { owner: r.owner, data };
    });
  }, []);

  if (record.owner !== owner) {
    ready.current = false;
    lastSaved.current = '';
    setRecord({ owner, data: load(owner) });
    setSync(owner ? 'loading' : 'local');
  }

  useEffect(() => {
    storage.set(keyOf(record.owner), JSON.stringify(record.data));
  }, [record]);

  // Read the account's copy after signing in (and again on retry).
  useEffect(() => {
    if (!owner) return;
    let cancelled = false;
    setSync('loading');
    fetchProgress<ProgressState>(owner)
      .then((remote) => {
        if (cancelled || latest.current.owner !== owner) return;
        const unsaved = storage.get(dirtyOf(owner)) === '1';
        if (remote) {
          const saved = complete(remote);
          lastSaved.current = JSON.stringify(saved);
          setRecord((r) => ({ owner, data: unsaved ? merge(saved, r.data) : saved }));
        } else {
          // A new account takes over what was collected in this browser before signing in.
          const guest = load(null);
          setRecord((r) => ({ owner, data: merge(r.data, guest) }));
          if (!isEmpty(guest)) storage.set(`${keyOf(owner)}.adopted`, '1');
        }
        ready.current = true;
        setSync('saved');
      })
      .catch(() => {
        if (!cancelled) setSync('error');
      });
    return () => {
      cancelled = true;
    };
  }, [owner, attempt]);

  const push = useCallback(async () => {
    const { owner: who, data } = latest.current;
    if (!who || !ready.current) return !who;
    const text = JSON.stringify(data);
    if (text === lastSaved.current) return true;
    setSync('saving');
    try {
      await saveProgress(who, data);
      lastSaved.current = text;
      if (JSON.stringify(latest.current.data) === text) storage.set(dirtyOf(who), null);
      // The browser copy that moved into a new account is removed only after the account really has it.
      if (storage.get(`${keyOf(who)}.adopted`)) {
        storage.set(KEY, null);
        storage.set(`${keyOf(who)}.adopted`, null);
      }
      setSync('saved');
      return true;
    } catch {
      setSync('error');
      return false;
    }
  }, []);

  // Upload shortly after changes stop.
  useEffect(() => {
    if (!record.owner || !ready.current || JSON.stringify(record.data) === lastSaved.current) return;
    const t = window.setTimeout(push, 1200);
    return () => window.clearTimeout(t);
  }, [record, push]);

  const retry = useCallback(() => {
    if (ready.current) void push();
    else setAttempt((n) => n + 1);
  }, [push]);

  // Pick up the connection again, and see what another device saved while this page was in the background.
  useEffect(() => {
    if (!owner) return;
    const back = () => {
      if (!ready.current) return setAttempt((n) => n + 1);
      if (storage.get(dirtyOf(owner)) === '1') void push();
      else setAttempt((n) => n + 1);
    };
    const shown = () => {
      if (document.visibilityState === 'visible') back();
    };
    window.addEventListener('online', back);
    document.addEventListener('visibilitychange', shown);
    return () => {
      window.removeEventListener('online', back);
      document.removeEventListener('visibilitychange', shown);
    };
  }, [owner, push]);

  const leaveAccount = useCallback(async () => {
    const who = latest.current.owner;
    const saved = await push();
    await signOut();
    // Leave nothing behind on a shared computer, unless it has not been saved yet.
    if (who && saved && storage.get(dirtyOf(who)) !== '1') window.setTimeout(() => storage.set(keyOf(who), null), 0);
  }, [push]);

  const visit = useCallback((kind: Kind, id: string) => {
    update((s) =>
      s.visited[kind].includes(id) ? s : { ...s, visited: { ...s.visited, [kind]: [...s.visited[kind], id] } },
    );
  }, [update]);
  const recordScore = useCallback((id: string, pct: number) => {
    update((s) => (s.scores[id] !== undefined && s.scores[id] >= pct ? s : { ...s, scores: { ...s.scores, [id]: pct } }));
  }, []);
  const setName = useCallback((name: string) => update((s) => ({ ...s, name })), [update]);
  const reset = useCallback(() => update(() => empty()), [update]);

  const value = useMemo(
    () => ({ state, points: totalPoints(state), visit, recordScore, setName, reset, sync, retry, leaveAccount }),
    [state, visit, recordScore, setName, reset, sync, retry, leaveAccount],
  );
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
