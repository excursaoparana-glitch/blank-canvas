begin;
create table if not exists public.company_testimonials (
 id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid(), name text not null check(length(btrim(name)) between 2 and 100), rating integer not null check(rating between 0 and 5), comment text not null check(length(btrim(comment)) between 10 and 1500), photo text not null default '' check(length(photo)<=250000 and (photo='' or photo ~ '^data:image/jpeg;base64,[A-Za-z0-9+/=]+$')), approved boolean not null default false, created_at timestamptz not null default now(), unique(user_id)
);
alter table public.company_testimonials enable row level security;
revoke all on public.company_testimonials from anon,authenticated;
grant select on public.company_testimonials to anon,authenticated;
grant insert(name,rating,comment,photo) on public.company_testimonials to authenticated;
grant update(approved) on public.company_testimonials to authenticated;
create policy company_testimonials_public_read on public.company_testimonials for select to anon,authenticated using(approved);
create policy company_testimonials_admin_read on public.company_testimonials for select to authenticated using(exists(select 1 from public.trip_admins a where a.user_id=(select auth.uid())));
create policy company_testimonials_submit on public.company_testimonials for insert to authenticated with check(user_id=(select auth.uid()) and not approved);
create policy company_testimonials_moderate on public.company_testimonials for update to authenticated using(exists(select 1 from public.trip_admins a where a.user_id=(select auth.uid()))) with check(exists(select 1 from public.trip_admins a where a.user_id=(select auth.uid())));
commit;