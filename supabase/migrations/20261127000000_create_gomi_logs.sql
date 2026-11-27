-- ゴミ出しの記録。1ユーザー1日1件。
create table public.gomi_logs (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  collected_on date not null,
  area text not null check (area in ('A', 'B')),
  categories text[] not null default '{}',
  created_at timestamptz not null default now(),
  unique (user_id, collected_on)
);

alter table public.gomi_logs enable row level security;

-- 匿名サインインのユーザーも authenticated ロールになる
grant select, insert, delete on public.gomi_logs to authenticated;

create policy "自分の記録を読める" on public.gomi_logs
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "自分の記録を追加できる" on public.gomi_logs
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "自分の記録を削除できる" on public.gomi_logs
  for delete to authenticated
  using ((select auth.uid()) = user_id);
