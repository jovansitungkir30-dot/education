/** The demo sign-in form. The sample account is already filled in, so no one needs to type a password. */
import { useState } from 'react';
import { DEMO_ACCOUNTS, type Role } from '../data/adminDemo';
import { useSession } from '../lib/session';
import { href } from '../lib/router';

export const DemoNote = ({ children }: { children: string }) => (
  <p className="m-0 rounded-lg border-2 border-dashed border-terracotta-500 bg-cream px-3 py-2 text-sm text-ink">
    <strong>Mode demo. </strong>{children}
  </p>
);

/** `only` fixes the form to one role, for pages that need that role. */
export default function SignInForm({ only, onDone }: { only?: Role; onDone?: (role: Role) => void }) {
  const { signIn } = useSession();
  const [role, setRole] = useState<Role>(only ?? 'pengunjung');
  const [user, setUser] = useState<string>(DEMO_ACCOUNTS[role].user);
  const [password, setPassword] = useState<string>(DEMO_ACCOUNTS[role].password);
  const [failed, setFailed] = useState(false);

  const choose = (next: Role) => {
    setRole(next);
    setUser(DEMO_ACCOUNTS[next].user);
    setPassword(DEMO_ACCOUNTS[next].password);
    setFailed(false);
  };

  return (
    <form
      className="paper mx-auto flex max-w-md flex-col gap-4 rounded-xl p-6 sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        if (user !== DEMO_ACCOUNTS[role].user || password !== DEMO_ACCOUNTS[role].password) return setFailed(true);
        signIn(role);
        onDone?.(role);
      }}
    >
      <h2 className="m-0 text-3xl">{only === 'admin' ? 'Masuk admin' : 'Masuk'}</h2>
      {!only && (
        <div className="grid grid-cols-2 gap-2" role="group" aria-label="Masuk sebagai">
          {(Object.keys(DEMO_ACCOUNTS) as Role[]).map((r) => (
            <button key={r} type="button" className="chip" aria-pressed={role === r} onClick={() => choose(r)}>{DEMO_ACCOUNTS[r].label}</button>
          ))}
        </div>
      )}
      <DemoNote>Akun contoh sudah terisi. Login ini hanya percontohan dan tidak aman untuk data asli, jadi jangan masukkan kata sandi sungguhan.</DemoNote>
      <label className="flex flex-col gap-1 text-sm font-semibold">
        Nama pengguna
        <input className="min-h-11 rounded-lg border border-ink/30 bg-white px-3 text-base" value={user} autoComplete="off" onChange={(e) => { setUser(e.target.value); setFailed(false); }} />
      </label>
      <label className="flex flex-col gap-1 text-sm font-semibold">
        Kata sandi
        <input type="password" className="min-h-11 rounded-lg border border-ink/30 bg-white px-3 text-base" value={password} autoComplete="off" onChange={(e) => { setPassword(e.target.value); setFailed(false); }} />
      </label>
      <p role="alert" className="m-0 text-sm font-semibold text-terracotta-700 empty:hidden">{failed ? 'Nama pengguna atau kata sandi tidak cocok dengan akun contoh.' : ''}</p>
      <button type="submit" className="btn btn-terra">Masuk sebagai {DEMO_ACCOUNTS[role].label.toLowerCase()}</button>
      <a className="text-sm underline" href={href('/')}>{only ? 'Kembali ke website' : 'Lanjut tanpa login'}</a>
    </form>
  );
}
