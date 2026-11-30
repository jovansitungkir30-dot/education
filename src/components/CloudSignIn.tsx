/** E-mail sign-in and sign-up for real accounts, whose learning progress is saved on the server. */
import { useState } from 'react';
import { explain, signIn, signUp } from '../lib/supabase';
import { href } from '../lib/router';

export default function CloudSignIn({ notice }: { notice?: string | null }) {
  const [mode, setMode] = useState<'masuk' | 'daftar'>('masuk');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState(notice ?? '');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    setInfo('');
    try {
      if (mode === 'masuk') await signIn(email.trim(), password);
      else if (await signUp(email.trim(), password)) {
        setPassword('');
        setMode('masuk');
        setInfo('Cek email untuk konfirmasi, lalu masuk. Jika email sudah terdaftar, langsung masuk saja.');
      }
    } catch (failure) {
      setError(explain(failure));
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="paper mx-auto flex max-w-md flex-col gap-4 rounded-xl p-6 sm:p-8" onSubmit={submit}>
      <h2 className="m-0 text-3xl">{mode === 'masuk' ? 'Masuk' : 'Daftar'}</h2>
      <div className="grid grid-cols-2 gap-2" role="group" aria-label="Pilih masuk atau daftar">
        {(['masuk', 'daftar'] as const).map((m) => (
          <button key={m} type="button" className="chip" aria-pressed={mode === m} onClick={() => { setMode(m); setError(''); setInfo(''); }}>{m === 'masuk' ? 'Masuk' : 'Daftar'}</button>
        ))}
      </div>
      {info && <p role="status" className="m-0 rounded-lg bg-cream px-3 py-2 text-sm">{info}</p>}
      <label className="flex flex-col gap-1 text-sm font-semibold">
        Email
        <input type="email" required className="min-h-11 rounded-lg border border-ink/30 bg-white px-3 text-base" value={email} autoComplete="email" onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label className="flex flex-col gap-1 text-sm font-semibold">
        Password
        <input type="password" required minLength={mode === 'daftar' ? 8 : undefined} className="min-h-11 rounded-lg border border-ink/30 bg-white px-3 text-base" value={password} autoComplete={mode === 'masuk' ? 'current-password' : 'new-password'} onChange={(e) => setPassword(e.target.value)} />
        {mode === 'daftar' && <span className="font-normal opacity-75">Minimal 8 karakter.</span>}
      </label>
      <p role="alert" className="m-0 text-sm font-semibold text-terracotta-700 empty:hidden">{error}</p>
      <button type="submit" className="btn btn-terra" disabled={busy}>{busy ? 'Memproses…' : mode === 'masuk' ? 'Masuk' : 'Daftar'}</button>
      <div className="flex justify-between gap-3 text-sm">
        <a className="underline" href={href('/')}>Lanjut tanpa login</a>
        <a className="underline" href={href('/admin')}>Admin demo</a>
      </div>
    </form>
  );
}
