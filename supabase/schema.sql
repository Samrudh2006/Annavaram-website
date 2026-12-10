-- Annavaram Devasthanam (unofficial site) - content backend
-- Run in the Supabase SQL editor. Safe to re-run.
--
-- Access model:
--   anon            -> SELECT on published rows only
--   authenticated   -> full write access, but only accounts listed in admin_users
--   admin_users     -> no API grants; read through the security-definer is_admin()

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- helpers
-- ---------------------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.admin_users (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  email      text not null,
  role       text not null default 'admin',
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;
-- no policies and no grants: this table is only readable through is_admin()

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admin_users a where a.user_id = auth.uid());
$$;

-- ---------------------------------------------------------------------------
-- 1. temple timings (daily ritual schedule)
-- ---------------------------------------------------------------------------

create table if not exists public.temple_timings (
  id         uuid primary key default gen_random_uuid(),
  slug       text not null unique,
  time_label text not null,
  ritual     jsonb not null default '{}'::jsonb,   -- {en, te}
  notes      jsonb not null default '{}'::jsonb,   -- {en, te}
  sort_order integer not null default 0,
  published  boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- 2. festivals and their dates
-- ---------------------------------------------------------------------------

create table if not exists public.festivals (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,
  name          jsonb not null default '{}'::jsonb,
  lunar_timing  jsonb not null default '{}'::jsonb,
  season        text check (season in ('Spring-Summer', 'Monsoon', 'Autumn-Winter')),
  highlight     boolean not null default false,
  description   jsonb not null default '{}'::jsonb,
  image         text,
  starts_on     date,
  ends_on       date,
  source_url    text,
  last_verified date,
  sort_order    integer not null default 0,
  published     boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- 3. sevas and their prices
-- ---------------------------------------------------------------------------

create table if not exists public.sevas (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,
  title         jsonb not null default '{}'::jsonb,
  category      jsonb not null default '{}'::jsonb,
  description   jsonb not null default '{}'::jsonb,
  rate          jsonb not null default '{}'::jsonb,
  price_rs      integer,
  timing        jsonb not null default '{}'::jsonb,
  booking_url   text,
  image         text,
  source_url    text,
  last_verified date,
  sort_order    integer not null default 0,
  published     boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- 4. halls and rooms tariff
-- ---------------------------------------------------------------------------

create table if not exists public.halls_tariffs (
  id         uuid primary key default gen_random_uuid(),
  slug       text not null unique,
  name       jsonb not null default '{}'::jsonb,
  category   text not null default 'hall' check (category in ('hall', 'room', 'cottage', 'stage', 'parking', 'other')),
  rooms      integer,
  rent_rs    integer not null default 0,
  notes      jsonb not null default '{}'::jsonb,
  sort_order integer not null default 0,
  published  boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- 5. gallery items
-- ---------------------------------------------------------------------------

create table if not exists public.gallery_items (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  src         text not null,
  title       jsonb not null default '{}'::jsonb,
  caption     jsonb not null default '{}'::jsonb,
  category    text not null default 'Temple Architecture',
  attribution text,
  sort_order  integer not null default 0,
  published   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- 6. announcements
-- ---------------------------------------------------------------------------

create table if not exists public.announcements (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,
  category      jsonb not null default '{}'::jsonb,
  title         jsonb not null default '{}'::jsonb,
  summary       jsonb not null default '{}'::jsonb,
  verified_date date,
  link          text,
  pinned        boolean not null default false,
  sort_order    integer not null default 0,
  published     boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- 7. page content blocks
-- ---------------------------------------------------------------------------

create table if not exists public.page_content (
  id         uuid primary key default gen_random_uuid(),
  page       text not null,
  block_key  text not null,
  title      jsonb not null default '{}'::jsonb,
  body       jsonb not null default '{}'::jsonb,
  sort_order integer not null default 0,
  published  boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (page, block_key)
);

-- ---------------------------------------------------------------------------
-- 8. live temple status (single row, shown in the site header)
-- ---------------------------------------------------------------------------

create table if not exists public.site_status (
  id                 integer primary key default 1 check (id = 1),
  queue_wait         text not null default '',
  darshan_status     text not null default 'Open · Normal Flow',
  vratham_next_batch text not null default '',
  updated_by         text not null default 'Temple Control Room',
  updated_at         timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- triggers
-- ---------------------------------------------------------------------------

do $$
declare t text;
begin
  foreach t in array array['temple_timings','festivals','sevas','halls_tariffs','gallery_items','announcements','page_content']
  loop
    execute format('drop trigger if exists set_updated_at on public.%I', t);
    execute format('create trigger set_updated_at before update on public.%I for each row execute function public.set_updated_at()', t);
  end loop;
end;
$$;

-- ---------------------------------------------------------------------------
-- row level security
-- ---------------------------------------------------------------------------

do $$
declare t text;
begin
  foreach t in array array['temple_timings','festivals','sevas','halls_tariffs','gallery_items','announcements','page_content']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "read published" on public.%I', t);
    execute format('create policy "read published" on public.%I for select to anon, authenticated using (published)', t);
    execute format('drop policy if exists "admin write" on public.%I', t);
    execute format('create policy "admin write" on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end;
$$;

alter table public.site_status enable row level security;
drop policy if exists "read status" on public.site_status;
create policy "read status" on public.site_status for select to anon, authenticated using (true);
drop policy if exists "admin write status" on public.site_status;
create policy "admin write status" on public.site_status for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- API grants
-- ---------------------------------------------------------------------------

grant usage on schema public to anon, authenticated;
grant select on public.temple_timings, public.festivals, public.sevas, public.halls_tariffs,
                public.gallery_items, public.announcements, public.page_content, public.site_status
  to anon, authenticated;
grant insert, update, delete on public.temple_timings, public.festivals, public.sevas, public.halls_tariffs,
                                public.gallery_items, public.announcements, public.page_content, public.site_status
  to authenticated;

-- keep the live status row present
insert into public.site_status (id) values (1) on conflict (id) do nothing;

-- ask PostgREST to pick up the new schema
notify pgrst, 'reload schema';
