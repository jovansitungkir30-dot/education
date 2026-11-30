/**
 * The small part of Supabase this site uses, over its HTTP API: e-mail sign-up and sign-in, and one row of
 * learning progress per user. Only the publishable key is used here. Row level security in the database is what
 * keeps each user to their own row (see supabase/schema.sql). Never put a secret key in this project's source.
 */
import { useSyncExternalStore } from 'react';

const URL_BASE = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

/** Without both settings the site keeps its demo sign-in and stores progress in the browser only. */
export const cloudEnabled = !!URL_BASE && !!KEY;

export interface CloudSession {
  accessToken: string;
  refreshToken: string;
  /** Seconds since 1970. */
  expiresAt: number;
  userId: string;
  email: string;
}

const SESSION = 'ruangnusantara.cloud-session';
/** The address a sign-up was started for in this browser; a confirmation link is only accepted for it. */
const PENDING = 'ruangnusantara.cloud-pending';

const store = {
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
      /* The session then lasts until the page is closed. */
    }
  },
};

const load = (): CloudSession | null => {
  try {
    return cloudEnabled ? JSON.parse(store.get(SESSION) ?? 'null') : null;
  } catch {
    return null;
  }
};

let current: CloudSession | null = load();
const listeners = new Set<() => void>();

function setSession(next: CloudSession | null) {
  current = next;
  store.set(SESSION, next ? JSON.stringify(next) : null);
  listeners.forEach((notify) => notify());
}

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
};

export const useCloudSession = () => useSyncExternalStore(subscribe, () => current);

// Signing in or out in another tab applies here too.
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key !== SESSION) return;
    current = load();
    listeners.forEach((notify) => notify());
  });
}

export class CloudError extends Error {
  constructor(message: string, readonly status: number, readonly code: string) {
    super(message);
  }
}

async function call(path: string, init: RequestInit & { token?: string } = {}) {
  const { token, headers, ...rest } = init;
  let response: Response;
  try {
    response = await fetch(`${URL_BASE}${path}`, {
      ...rest,
      headers: { apikey: KEY!, 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...headers },
    });
  } catch {
    throw new CloudError('Tidak dapat terhubung ke server.', 0, 'network');
  }
  const text = await response.text();
  let body: any = null;
  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    /* Not JSON. */
  }
  if (!response.ok) throw new CloudError(body?.msg ?? body?.message ?? body?.error_description ?? 'Permintaan gagal.', response.status, String(body?.error_code ?? body?.code ?? body?.error ?? ''));
  return body;
}

const toSession = (body: any): CloudSession => ({
  accessToken: body.access_token,
  refreshToken: body.refresh_token,
  expiresAt: body.expires_at ?? Math.floor(Date.now() / 1000) + Number(body.expires_in ?? 3600),
  userId: body.user.id,
  email: body.user.email,
});

export async function signIn(email: string, password: string) {
  setSession(toSession(await call('/auth/v1/token?grant_type=password', { method: 'POST', body: JSON.stringify({ email, password }) })));
}

/** Resolves to true when the account still has to be confirmed through the e-mail that was sent. */
export async function signUp(email: string, password: string): Promise<boolean> {
  store.set(PENDING, email.toLowerCase());
  const back = encodeURIComponent(`${location.origin}${location.pathname}`);
  const body = await call(`/auth/v1/signup?redirect_to=${back}`, { method: 'POST', body: JSON.stringify({ email, password }) });
  if (!body?.access_token) return true;
  store.set(PENDING, null);
  setSession(toSession(body));
  return false;
}

export async function signOut() {
  const token = current?.accessToken;
  setSession(null);
  if (token) await call('/auth/v1/logout?scope=local', { method: 'POST', token }).catch(() => {});
}

let refreshing: Promise<string> | null = null;

/** A usable access token, renewed shortly before it expires. */
async function accessToken(): Promise<string> {
  if (!current) throw new CloudError('Belum masuk.', 401, 'signed_out');
  if (current.expiresAt - Date.now() / 1000 > 60) return current.accessToken;
  const refresh = current.refreshToken;
  refreshing ??= call('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: JSON.stringify({ refresh_token: refresh }) })
    .then((body) => {
      const next = toSession(body);
      setSession(next);
      return next.accessToken;
    })
    .catch((error: CloudError) => {
      // A refused refresh token means the sign-in is over; a network problem does not.
      if (error.status >= 400 && error.status < 500) setSession(null);
      throw error;
    })
    .finally(() => {
      refreshing = null;
    });
  return refreshing;
}

/** The saved progress of the signed-in user, or null when the account has none yet. */
export async function fetchProgress<T>(userId: string): Promise<T | null> {
  const rows = await call(`/rest/v1/progress?select=data&user_id=eq.${encodeURIComponent(userId)}`, { token: await accessToken() });
  return rows?.[0]?.data ?? null;
}

export async function saveProgress(userId: string, data: unknown) {
  await call('/rest/v1/progress?on_conflict=user_id', {
    method: 'POST',
    token: await accessToken(),
    headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
    body: JSON.stringify({ user_id: userId, data, updated_at: new Date().toISOString() }),
  });
}

/**
 * The e-mail confirmation link comes back with tokens in the address. They are accepted only for the address
 * that signed up in this browser, so that a link made by someone else cannot sign a visitor into their account.
 * Returns a message to show, if any. Runs before the router reads the address.
 */
export async function finishEmailLink(): Promise<string | null> {
  const raw = location.hash.slice(1);
  if (!cloudEnabled || !/^(access_token|error)=/.test(raw)) return null;
  const params = new URLSearchParams(raw);
  history.replaceState(null, '', `${location.pathname}${location.search}#/masuk`);
  if (params.get('error')) return 'Tautan email tidak berlaku atau sudah kedaluwarsa.';
  const token = params.get('access_token')!;
  try {
    const user = await call('/auth/v1/user', { token });
    if (user.email.toLowerCase() !== store.get(PENDING)) return 'Email sudah dikonfirmasi. Silakan masuk.';
    store.set(PENDING, null);
    setSession(toSession({ access_token: token, refresh_token: params.get('refresh_token'), expires_in: params.get('expires_in'), user }));
    return null;
  } catch {
    return 'Tautan email tidak dapat diproses. Silakan masuk.';
  }
}

/** Short Indonesian wording for the errors a visitor can run into. */
export function explain(error: unknown): string {
  const e = error as CloudError;
  const text = `${e.code} ${e.message}`.toLowerCase();
  if (e.code === 'network') return 'Tidak dapat terhubung. Cek koneksi internet.';
  if (e.status === 429 || text.includes('rate limit')) return 'Terlalu banyak percobaan. Coba lagi nanti.';
  if (text.includes('invalid_credentials') || text.includes('invalid login')) return 'Email atau password salah.';
  if (text.includes('not_confirmed') || text.includes('not confirmed')) return 'Email belum dikonfirmasi. Cek kotak masuk.';
  if (text.includes('already')) return 'Email sudah terdaftar. Silakan masuk.';
  if (text.includes('weak') || text.includes('password should')) return 'Password terlalu lemah.';
  if (text.includes('not authorized')) return 'Email konfirmasi tidak dapat dikirim ke alamat ini.';
  if (text.includes('email')) return 'Alamat email tidak dapat dipakai.';
  return 'Gagal. Coba lagi.';
}
