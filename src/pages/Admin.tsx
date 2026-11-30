/**
 * Demo admin area: a sample sign-in and a dashboard that reads the site's real content. Edits are drafts kept
 * for this browser tab only; they never change what visitors see.
 */
import { useEffect, useMemo, useState } from 'react';
import { DEMO_ACCOUNT, DRAFT_KEY, SESSION_KEY } from '../data/adminDemo';
import { AREAS } from '../data/area-content';
import { TOPICS as ROOMS } from '../data/arena';
import { ADMIN, fullName } from '../data/atlas';
import { CUSTOMS, FOODS } from '../data/heritage';
import { JOURNEYS } from '../data/journeys';
import { galleryFor, shownArea } from '../data/media';
import { MODULES } from '../data/modules';
import { href } from '../lib/router';

const read = (key: string) => {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
};
const write = (key: string, value: string | null) => {
  try {
    if (value === null) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, value);
  } catch {
    /* The demo then lasts only until the page is left. */
  }
};

const DemoNote = ({ children }: { children: string }) => (
  <p className="m-0 rounded-lg border-2 border-dashed border-terracotta-500 bg-cream px-3 py-2 text-sm text-ink">
    <strong>Mode demo. </strong>{children}
  </p>
);

function SignIn({ onEnter }: { onEnter: () => void }) {
  const [user, setUser] = useState<string>(DEMO_ACCOUNT.user);
  const [password, setPassword] = useState<string>(DEMO_ACCOUNT.password);
  const [failed, setFailed] = useState(false);
  return (
    <form
      className="paper mx-auto flex max-w-md flex-col gap-4 rounded-xl p-6 sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        if (user === DEMO_ACCOUNT.user && password === DEMO_ACCOUNT.password) onEnter();
        else setFailed(true);
      }}
    >
      <h2 className="m-0 text-3xl">Masuk admin</h2>
      <DemoNote>Akun contoh sudah terisi. Halaman ini hanya percontohan dan tidak aman untuk data asli, jadi jangan masukkan kata sandi sungguhan.</DemoNote>
      <label className="flex flex-col gap-1 text-sm font-semibold">
        Nama pengguna
        <input className="min-h-11 rounded-lg border border-ink/30 bg-white px-3 text-base" value={user} autoComplete="off" onChange={(e) => { setUser(e.target.value); setFailed(false); }} />
      </label>
      <label className="flex flex-col gap-1 text-sm font-semibold">
        Kata sandi
        <input type="password" className="min-h-11 rounded-lg border border-ink/30 bg-white px-3 text-base" value={password} autoComplete="off" onChange={(e) => { setPassword(e.target.value); setFailed(false); }} />
      </label>
      <p role="alert" className="m-0 text-sm font-semibold text-terracotta-700 empty:hidden">{failed ? 'Nama pengguna atau kata sandi tidak cocok dengan akun contoh. Muat ulang halaman untuk mengisinya kembali.' : ''}</p>
      <button type="submit" className="btn btn-terra">Masuk sebagai admin contoh</button>
      <a className="text-sm underline" href={href('/')}>Kembali ke website</a>
    </form>
  );
}

function rowsOfData() {
  return ADMIN.map((d) => {
    const all = AREAS[d.id];
    const shown = shownArea(d.id);
    const names = <T,>(list: T[], visible: T[], label: (x: T) => string) => list.filter((x) => !visible.includes(x)).map(label);
    const hidden = [
      ...names(all.places, shown.places, (x) => `Tempat: ${x.name}`),
      ...names(all.life, shown.life, (x) => `Cerita: ${x.title}`),
      ...names(all.traditions, shown.traditions, ([k]) => `Tradisi: ${CUSTOMS[k].name}`),
      ...names(all.foods, shown.foods, ([k]) => `Kuliner: ${FOODS[k].name}`),
    ];
    const total = all.places.length + all.life.length + all.traditions.length + all.foods.length;
    return { id: d.id, name: fullName(d), lead: all.lead, total, shown: total - hidden.length, photos: galleryFor(d.id).length, hidden };
  });
}

type Row = ReturnType<typeof rowsOfData>[number];

/** An example edit form. The draft stays in this tab and is never written to the site's content. */
function Editor({ row, draft, onSave, onClose }: { row: Row; draft?: string; onSave: (text: string | null) => void; onClose: () => void }) {
  const [text, setText] = useState(draft ?? row.lead);
  return (
    <section aria-label={`Kelola ${row.name}`} className="paper rounded-xl border-2 border-gold-700 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="m-0 text-2xl">{row.name}</h3>
        <button type="button" className="chip" onClick={onClose}>Tutup</button>
      </div>
      <div className="mt-4 grid gap-6 lg:grid-cols-2">
        <form onSubmit={(e) => { e.preventDefault(); onSave(text.trim() && text.trim() !== row.lead ? text.trim() : null); }} className="flex flex-col gap-3">
          <label className="flex flex-col gap-1 text-sm font-semibold">
            Pengantar daerah (contoh formulir ubah)
            <textarea className="min-h-32 rounded-lg border border-ink/30 bg-white p-3 text-base" maxLength={400} value={text} onChange={(e) => setText(e.target.value)} />
          </label>
          <div className="flex flex-wrap gap-2">
            <button type="submit" className="btn btn-terra">Simpan draf</button>
            {draft && <button type="button" className="btn btn-line" onClick={() => { setText(row.lead); onSave(null); }}>Hapus draf</button>}
            <a className="btn btn-line" href={href('/wilayah', { id: row.id })}>Lihat halaman daerah</a>
          </div>
          <p role="status" className="m-0 text-sm">{draft ? 'Draf tersimpan di tab ini. Halaman daerah tidak berubah.' : 'Belum ada draf.'}</p>
        </form>
        <div>
          <h4 className="mt-0 mb-2 text-lg">Entri tanpa foto ({row.hidden.length})</h4>
          {row.hidden.length ? (
            <ul className="m-0 max-h-60 list-disc overflow-y-auto pl-5 text-sm">{row.hidden.map((x) => <li key={x}>{x}</li>)}</ul>
          ) : (
            <p className="m-0 text-sm">Semua entri sudah punya foto.</p>
          )}
        </div>
      </div>
    </section>
  );
}

function Dashboard({ onLeave }: { onLeave: () => void }) {
  const rows = useMemo(rowsOfData, []);
  const [query, setQuery] = useState('');
  const [onlyGaps, setOnlyGaps] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<Record<string, string>>(() => {
    try {
      return JSON.parse(read(DRAFT_KEY) ?? '{}');
    } catch {
      return {};
    }
  });
  useEffect(() => write(DRAFT_KEY, JSON.stringify(drafts)), [drafts]);

  const sum = (pick: (r: Row) => number) => rows.reduce((n, r) => n + pick(r), 0);
  const stats: [string, string | number][] = [
    ['Kabupaten dan kota', rows.length],
    ['Entri tampil', `${sum((r) => r.shown)}/${sum((r) => r.total)}`],
    ['Entri tanpa foto', sum((r) => r.hidden.length)],
    ['Ruang Arena 3D', ROOMS.length],
    ['Jalur jelajah', JOURNEYS.length],
    ['Modul belajar', MODULES.length],
  ];
  const visible = rows.filter((r) => r.name.toLowerCase().includes(query.trim().toLowerCase()) && (!onlyGaps || r.hidden.length));
  const current = rows.find((r) => r.id === open);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="m-0">Masuk sebagai <strong>{DEMO_ACCOUNT.name}</strong></p>
        <button type="button" className="btn btn-line" onClick={onLeave}>Keluar</button>
      </div>
      <DemoNote>Angka di bawah dibaca dari data website. Perubahan hanya berupa draf di tab ini dan tidak mengubah website.</DemoNote>

      <dl className="m-0 grid grid-cols-2 gap-3 md:grid-cols-3">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-xl border border-ivory/20 bg-forest-800 p-4">
            <dt className="text-sm opacity-80">{label}</dt>
            <dd className="m-0 font-display text-3xl text-gold-300 tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>

      {current && <Editor key={current.id} row={current} draft={drafts[current.id]} onClose={() => setOpen(null)} onSave={(text) => setDrafts((d) => { const next = { ...d }; if (text === null) delete next[current.id]; else next[current.id] = text; return next; })} />}

      <section className="paper rounded-xl p-4 sm:p-6" aria-labelledby="admin-daerah">
        <h2 id="admin-daerah" className="mt-0 mb-3 text-3xl">Materi per daerah</h2>
        <div className="mb-3 flex flex-wrap items-end gap-3">
          <label className="flex min-w-56 flex-1 flex-col gap-1 text-sm font-semibold">
            Cari daerah
            <input type="search" className="min-h-11 rounded-lg border border-ink/30 bg-white px-3 text-base" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Contoh: Karo" />
          </label>
          <label className="flex min-h-11 items-center gap-2 text-sm font-semibold">
            <input type="checkbox" className="size-4 accent-terracotta-500" checked={onlyGaps} onChange={(e) => setOnlyGaps(e.target.checked)} />
            Hanya yang masih kurang foto
          </label>
        </div>
        <p className="mt-0 mb-2 text-sm" role="status">{visible.length} dari {rows.length} daerah</p>
        <div className="relative overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b-2 border-ink/70">
                <th scope="col" className="py-2 pr-3">Daerah</th>
                <th scope="col" className="py-2 pr-3 text-right">Entri tampil</th>
                <th scope="col" className="py-2 pr-3 text-right">Tanpa foto</th>
                <th scope="col" className="py-2 pr-3 text-right">Foto galeri</th>
                <th scope="col" className="py-2"><span className="sr-only">Tindakan</span></th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {visible.map((r) => (
                <tr key={r.id} className={`border-b border-ink/15 ${open === r.id ? 'bg-cream' : ''}`}>
                  <th scope="row" className="py-2 pr-3 font-semibold">{r.name}{drafts[r.id] && <span className="ml-2 rounded bg-gold-300 px-1.5 py-0.5 text-xs">Draf</span>}</th>
                  <td className="py-2 pr-3 text-right">{r.shown}/{r.total}</td>
                  <td className="py-2 pr-3 text-right">{r.hidden.length}</td>
                  <td className="py-2 pr-3 text-right">{r.photos}</td>
                  <td className="py-2 text-right"><button type="button" className="chip" aria-label={`Kelola ${r.name}`} onClick={() => { setOpen(r.id); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Kelola</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default function Admin() {
  const [signedIn, setSignedIn] = useState(() => read(SESSION_KEY) === '1');
  const enter = (value: boolean) => {
    write(SESSION_KEY, value ? '1' : null);
    setSignedIn(value);
  };
  useEffect(() => {
    document.title = 'Admin (demo) · RuangNusantara';
  }, [signedIn]);
  return (
    <div className="pt-30 pb-20">
      <div className="wrap">
        <h1 className="display mt-0 mb-6">Admin contoh</h1>
        {signedIn ? <Dashboard onLeave={() => enter(false)} /> : <SignIn onEnter={() => enter(true)} />}
      </div>
    </div>
  );
}
