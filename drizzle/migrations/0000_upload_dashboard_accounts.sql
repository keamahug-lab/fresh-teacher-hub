create type public.app_role as enum ('admin', 'uploader');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null default '',
  full_name text not null default '',
  created_at timestamptz not null default now()
);

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);

create table public.uploaded_documents (
  id uuid primary key,
  uploader_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  class_level text not null,
  subject text not null,
  description text not null default '',
  file_name text not null,
  storage_key text not null unique,
  content_type text not null,
  size_bytes bigint not null,
  status text not null default 'pending' check (status in ('pending', 'uploaded')),
  created_at timestamptz not null default now()
);
create index uploaded_documents_uploader_idx on public.uploaded_documents (uploader_id, created_at desc);
create index uploaded_documents_created_idx on public.uploaded_documents (created_at desc);

grant select on public.profiles to authenticated;
grant update (full_name) on public.profiles to authenticated;
grant all on public.profiles to service_role;
grant select, insert, delete on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
grant select on public.uploaded_documents to authenticated;
grant all on public.uploaded_documents to service_role;

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.uploaded_documents enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles where user_id = _user_id and role = _role
  )
$$;

create policy "Own profile or admin reads" on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')));
create policy "Own profile update" on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

create policy "Own roles or admin reads" on public.user_roles for select to authenticated
  using (user_id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')));
create policy "Admins approve uploaders" on public.user_roles for insert to authenticated
  with check (role = 'uploader' and (select public.has_role((select auth.uid()), 'admin')));
create policy "Admins unapprove uploaders" on public.user_roles for delete to authenticated
  using (role = 'uploader' and (select public.has_role((select auth.uid()), 'admin')));

create policy "Own uploads or admin reads" on public.uploaded_documents for select to authenticated
  using (uploader_id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')));

do $$
begin
  if exists (select 1 from pg_policies where roles && array['public', 'anon']::name[] and concat(qual, ' ', with_check) ~ '(^|[^A-Za-z0-9_.]|public\.)has_role\(') then
    raise exception 'a policy that calls has_role still applies to anon: add to authenticated before this revoke';
  end if;
end $$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', '')
  )
  on conflict (id) do nothing;

  if not exists (select 1 from public.user_roles where role = 'admin') then
    insert into public.user_roles (user_id, role) values (new.id, 'admin'), (new.id, 'uploader')
    on conflict do nothing;
  end if;
  return new;
end;
$$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();