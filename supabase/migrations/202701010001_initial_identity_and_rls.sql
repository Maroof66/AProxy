create extension if not exists pgcrypto;
create table if not exists public.batches(id uuid primary key default gen_random_uuid(),batch_name text not null unique,academic_year text not null,created_at timestamptz not null default now());
create table if not exists public.profiles(id uuid primary key references auth.users(id) on delete cascade,full_name text not null,email text not null unique,role text not null default 'student' check(role in ('student','faculty','admin')),roll_number integer check(roll_number between 1 and 100),batch_id uuid references public.batches(id) on delete restrict,created_at timestamptz not null default now());
create index if not exists profiles_batch_roll_idx on public.profiles(batch_id,roll_number);
-- Every Auth self-signup is a student; ignore all client-supplied role metadata.
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path='' as $$
begin
 insert into public.profiles(id,full_name,email,role) values(new.id,coalesce(nullif(trim(new.raw_user_meta_data->>'full_name'),''),split_part(new.email,'@',1)),lower(new.email),'student') on conflict(id) do nothing;
 return new;
end; $$;
drop trigger if exists on_auth_user_created_aproxy on auth.users;
create trigger on_auth_user_created_aproxy after insert on auth.users for each row execute procedure public.handle_new_user();
create or replace function public.current_app_role() returns text language sql stable security definer set search_path='' as $$ select p.role from public.profiles p where p.id=(select auth.uid()) $$;
alter table public.batches enable row level security;
alter table public.profiles enable row level security;
drop policy if exists "Authenticated users can view batches" on public.batches;
create policy "Authenticated users can view batches" on public.batches for select to authenticated using(true);
drop policy if exists "Users can read own profile" on public.profiles;
create policy "Users can read own profile" on public.profiles for select to authenticated using(id=(select auth.uid()) or public.current_app_role()='admin');
-- No client INSERT/UPDATE/DELETE policy exists for profiles. Admin role provisioning is a trusted operation only.
revoke all on public.profiles from anon,authenticated;
grant select on public.profiles to authenticated;
revoke all on public.batches from anon,authenticated;
grant select on public.batches to authenticated;
comment on table public.profiles is 'AProxy identity profile. Role is never writable by a normal client.'