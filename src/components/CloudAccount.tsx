/** The signed-in account: whose it is, whether progress is saved, and the way out. */
import { useState } from 'react';
import { useCloudSession } from '../lib/supabase';
import { useProgress } from '../lib/progress';
import { href } from '../lib/router';

const SYNC_TEXT = { local: '', loading: 'Mengambil kemajuan…', saved: 'Kemajuan tersimpan di akun.', saving: 'Menyimpan…', error: 'Kemajuan belum tersimpan ke akun. Data tetap ada di browser ini.' } as const;

export default function CloudAccount() {
  const session = useCloudSession()!;
  const { points, sync, retry, leaveAccount } = useProgress();
  const [leaving, setLeaving] = useState(false);
  return (
    <div className="paper mx-auto flex max-w-md flex-col gap-3 rounded-xl p-6 sm:p-8">
      <h2 className="m-0 text-3xl">Akun saya</h2>
      <p className="m-0 font-semibold break-all">{session.email}</p>
      <p className="m-0 text-sm">{points} poin</p>
      <p role="status" className={`m-0 text-sm ${sync === 'error' ? 'font-semibold text-terracotta-700' : ''}`}>{SYNC_TEXT[sync]}</p>
      {sync === 'error' && <button type="button" className="chip self-start" onClick={retry}>Coba lagi</button>}
      <a className="btn btn-terra" href={href('/learn')}>Mulai belajar</a>
      <a className="btn btn-line" href={href('/learn', { view: 'progress' })}>Lihat kemajuan saya</a>
      <button type="button" className="btn btn-line" disabled={leaving} onClick={() => { setLeaving(true); void leaveAccount(); }}>Keluar</button>
    </div>
  );
}
