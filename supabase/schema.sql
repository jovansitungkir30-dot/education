-- Jalankan sekali di Supabase: SQL Editor > New query > Run.
-- Satu baris kemajuan belajar untuk tiap pengguna.
create table public.progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- Tanpa baris ini, siapa pun yang punya publishable key bisa membaca semua data.
alter table public.progress enable row level security;

create policy "baca milik sendiri" on public.progress
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "tambah milik sendiri" on public.progress
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "ubah milik sendiri" on public.progress
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

grant select, insert, update on public.progress to authenticated;
