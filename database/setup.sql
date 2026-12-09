-- Run once in the SQL editor of a dedicated Supabase project.
-- No user is created here. Add Isabel via Auth > Users, then insert her UUID into trip_admins.
begin;
create table public.trip_admins(user_id uuid primary key references auth.users(id) on delete cascade);
create table public.trips(id uuid primary key default gen_random_uuid(),title text not null check(char_length(title) between 1 and 150),destination text not null check(char_length(destination) between 1 and 150),start_date date not null,end_date date not null check(end_date>=start_date),description text not null default '' check(char_length(description)<=2000),published boolean not null default false,created_at timestamptz not null default now());
create table public.trip_photos(id uuid primary key default gen_random_uuid(),trip_id uuid not null references public.trips on delete cascade,path text unique not null,caption text not null default '' check(char_length(caption)<=200),created_at timestamptz not null default now());
create table public.trip_reviews(id uuid primary key default gen_random_uuid(),trip_id uuid not null references public.trips on delete cascade,name text not null check(char_length(trim(name)) between 1 and 80),rating smallint not null check(rating between 1 and 5),comment text not null check(char_length(trim(comment)) between 1 and 1000),approved boolean not null default false,created_at timestamptz not null default now());
alter table public.trip_admins enable row level security;
alter table public.trips enable row level security;
alter table public.trip_photos enable row level security;
alter table public.trip_reviews enable row level security;
revoke all on public.trip_admins,public.trips,public.trip_photos,public.trip_reviews from anon,authenticated;
grant select on public.trip_admins to authenticated;
grant select on public.trips,public.trip_photos,public.trip_reviews to anon,authenticated;
grant insert,update,delete on public.trips,public.trip_photos to authenticated;
grant update,delete on public.trip_reviews to authenticated;
grant insert(trip_id,name,rating,comment) on public.trip_reviews to anon,authenticated;
create policy "admin can read own membership" on public.trip_admins for select to authenticated using(user_id=(select auth.uid()));
create policy "public trips" on public.trips for select to anon,authenticated using(published);
create policy "manage trips" on public.trips for all to authenticated using(exists(select 1 from public.trip_admins where user_id=(select auth.uid()))) with check(exists(select 1 from public.trip_admins where user_id=(select auth.uid())));
create policy "public photos" on public.trip_photos for select to anon,authenticated using(exists(select 1 from public.trips where id=trip_id and published));
create policy "manage photos" on public.trip_photos for all to authenticated using(exists(select 1 from public.trip_admins where user_id=(select auth.uid()))) with check(exists(select 1 from public.trip_admins where user_id=(select auth.uid())));
create policy "public approved reviews" on public.trip_reviews for select to anon,authenticated using(approved and exists(select 1 from public.trips where id=trip_id and published));
create policy "submit pending review for completed trip" on public.trip_reviews for insert to anon,authenticated with check(not approved and exists(select 1 from public.trips where id=trip_id and published and end_date < (now() at time zone 'America/Sao_Paulo')::date));
create policy "admin read reviews" on public.trip_reviews for select to authenticated using(exists(select 1 from public.trip_admins where user_id=(select auth.uid())));
create policy "admin moderate reviews" on public.trip_reviews for update to authenticated using(exists(select 1 from public.trip_admins where user_id=(select auth.uid()))) with check(exists(select 1 from public.trip_admins where user_id=(select auth.uid())));
create policy "admin delete reviews" on public.trip_reviews for delete to authenticated using(exists(select 1 from public.trip_admins where user_id=(select auth.uid())));
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('trip-photos','trip-photos',true,5242880,array['image/jpeg','image/png','image/webp']);
create policy "admin upload trip photos" on storage.objects for insert to authenticated with check(bucket_id='trip-photos' and exists(select 1 from public.trip_admins where user_id=(select auth.uid())));
create policy "admin list trip photos" on storage.objects for select to authenticated using(bucket_id='trip-photos' and exists(select 1 from public.trip_admins where user_id=(select auth.uid())));
create policy "admin remove trip photos" on storage.objects for delete to authenticated using(bucket_id='trip-photos' and exists(select 1 from public.trip_admins where user_id=(select auth.uid())));
insert into public.trips(title,destination,start_date,end_date,description,published) values
('Cianorte e Maringá','Paraná','2026-12-13','2026-12-13','Encerramento das viagens do ano para o Paraná.',true),
('São José do Rio Preto','São Paulo','2026-12-28','2026-12-29','Saída dia 28. Compras dia 29 de dezembro.',true);
commit;
-- After creating the one authorized user in Auth, run with her UUID:
-- insert into public.trip_admins(user_id) values ('UUID-DA-USUARIA');
