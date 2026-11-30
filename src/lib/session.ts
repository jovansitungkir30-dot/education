/** Who is signed in to the demo, kept for this browser tab only. The site itself never requires signing in. */
import { useSyncExternalStore } from 'react';
import { DEMO_ACCOUNTS, type Role } from '../data/adminDemo';

const KEY = 'ruangnusantara.demo-session';
const listeners = new Set<() => void>();

/** Used when the browser refuses storage; the sign-in then lasts until the page is reloaded. */
let memory: string | null = null;

const read = (): Role | null => {
  let value = memory;
  try {
    value = sessionStorage.getItem(KEY) ?? memory;
  } catch {
    /* Keep the in-memory value. */
  }
  return value && value in DEMO_ACCOUNTS ? (value as Role) : null;
};

function set(role: Role | null) {
  memory = role;
  try {
    if (role) sessionStorage.setItem(KEY, role);
    else sessionStorage.removeItem(KEY);
  } catch {
    /* Keep the in-memory value. */
  }
  listeners.forEach((notify) => notify());
}

export function useSession() {
  const role = useSyncExternalStore((notify) => {
    listeners.add(notify);
    return () => listeners.delete(notify);
  }, read);
  return { role, account: role ? DEMO_ACCOUNTS[role] : null, signIn: (r: Role) => set(r), signOut: () => set(null) };
}
