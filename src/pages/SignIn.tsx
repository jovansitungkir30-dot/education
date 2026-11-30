/** The demo sign-in page. Signing in is optional; every learning feature works without it. */
import { useEffect } from 'react';
import SignInForm from '../components/SignInForm';
import { useSession } from '../lib/session';
import { go, href } from '../lib/router';

export default function SignIn() {
  const { role, account, signOut } = useSession();
  useEffect(() => {
    document.title = 'Masuk · RuangNusantara';
  }, []);
  return (
    <div className="pt-30 pb-20">
      <div className="wrap">
        <h1 className="sr-only">Masuk</h1>
        {account ? (
          <div className="paper mx-auto flex max-w-md flex-col gap-3 rounded-xl p-6 sm:p-8">
            <h2 className="m-0 text-3xl">Halo, {account.name}</h2>
            <p className="m-0">Anda masuk dalam mode demo. Kemajuan belajar tetap disimpan di browser ini, bukan di akun.</p>
            {role === 'admin' ? <a className="btn btn-terra" href={href('/admin')}>Buka dashboard admin</a> : <a className="btn btn-terra" href={href('/learn')}>Mulai belajar</a>}
            {role !== 'admin' && <a className="btn btn-line" href={href('/learn', { view: 'progress' })}>Lihat kemajuan saya</a>}
            <button type="button" className="btn btn-line" onClick={signOut}>Keluar</button>
          </div>
        ) : (
          <SignInForm onDone={(r) => go(r === 'admin' ? '/admin' : '/masuk')} />
        )}
      </div>
    </div>
  );
}
