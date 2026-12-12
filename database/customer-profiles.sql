begin;
create table if not exists public.customer_profiles(user_id uuid primary key default auth.uid(),display_name text not null default '' check(length(display_name)<=80),avatar text not null default '' check(length(avatar)<=250000 and (avatar='' or avatar ~ '^data:image/jpeg;base64,[A-Za-z0-9+/=]+$')));
alter table public.customer_profiles enable row level security;
revoke all on public.customer_profiles from anon,authenticated;
grant select,insert,update on public.customer_profiles to authenticated;
create policy customer_profiles_owner_select on public.customer_profiles for select to authenticated using(user_id=(select auth.uid()));
create policy customer_profiles_owner_insert on public.customer_profiles for insert to authenticated with check(user_id=(select auth.uid()));
create policy customer_profiles_owner_update on public.customer_profiles for update to authenticated using(user_id=(select auth.uid())) with check(user_id=(select auth.uid()));
commit;