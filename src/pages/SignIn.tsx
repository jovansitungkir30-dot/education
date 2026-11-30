/** The sign-in page: real accounts when the server is configured, the demo otherwise. Signing in is optional. */
import { useEffect, useState } from 'react';
import CloudAccount from '../components/CloudAccount';
import CloudSignIn from '../components/CloudSignIn';
import SignInForm from '../components/SignInForm';
import { cloudEnabled, useCloudSession } from '../lib/supabase';
import { emailNotice } from '../lib/emailNotice';
import { useSession } from '../lib/session';
import { go, href } from '../lib/router';

export default function SignIn() {
  const { role, account, signOut } = useSession();
  const cloud = useCloudSession();
  const [demo, setDemo] = useState(false);
  const form = <SignInForm onDone={(r) => go(r === 'admin' ? '/admin' : '/masuk')} />;
  useEffect(() => {
    document.title = 'Masuk · RuangNusantara';
  }, []);
  return (
    <div className="pt-30 pb-20">
      <div className="wrap">
        <h1 className="sr-only">Masuk</h1>
        {cloud ? (
          <CloudAccount />
        ) : account ? (
          <div className="paper mx-auto flex max-w-md flex-col gap-3 rounded-xl p-6 sm:p-8">
            <h2 className="m-0 text-3xl">Halo, {account.name}</h2>
            <p className="m-0 text-sm">Akun demo</p>
            {role === 'admin' ? <a className="btn btn-terra" href={href('/admin')}>Buka dashboard admin</a> : <a className="btn btn-terra" href={href('/learn')}>Mulai belajar</a>}
            {role !== 'admin' && <a className="btn btn-line" href={href('/learn', { view: 'progress' })}>Lihat kemajuan saya</a>}
            <button type="button" className="btn btn-line" onClick={signOut}>Keluar</button>
          </div>
        ) : !cloudEnabled ? (
          form
        ) : demo ? (
          <>
            {form}
            <button type="button" className="mx-auto mt-4 block min-h-11 cursor-pointer text-sm underline" onClick={() => setDemo(false)}>Kembali ke login email</button>
          </>
        ) : (
          <CloudSignIn notice={emailNotice.take()} onDemo={() => setDemo(true)} />
        )}
      </div>
    </div>
  );
}
