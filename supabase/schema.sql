-- Hayagriva International School — Supabase schema.
-- Run once in Supabase → SQL Editor. Safe to re-run (uses IF NOT EXISTS / OR REPLACE).

-- ── Admins: only emails listed here can edit content ────────────────────────
create table if not exists public.admins (
  email text primary key,
  created_at timestamptz default now()
);
alter table public.admins enable row level security;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where lower(trim(email)) = lower(trim(auth.jwt() ->> 'email')));
$$;

drop policy if exists "admins read self" on public.admins;
create policy "admins read self" on public.admins for select using (public.is_admin());

-- ── Content tables ──────────────────────────────────────────────────────────
create table if not exists public.notices (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text,
  date date not null default current_date,
  category text not null default 'notice' check (category in ('notice','circular')),
  file_url text,
  in_ticker boolean default false,
  published boolean default true,
  sort int default 0,
  created_at timestamptz default now()
);

create table if not exists public.albums (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  date date not null default current_date,
  category text not null default 'gallery' check (category in ('gallery','sports','facilities')),
  description text,
  cover_url text,
  photos text[] default '{}',
  published boolean default true,
  sort int default 0,
  created_at timestamptz default now()
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  date date not null default current_date,
  place text,
  summary text,
  body text,
  cover_url text,
  photos text[] default '{}',
  published boolean default true,
  sort int default 0,
  created_at timestamptz default now()
);

create table if not exists public.videos (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  date date default current_date,
  youtube_url text,
  file_url text,
  featured boolean default false,
  published boolean default true,
  sort int default 0,
  created_at timestamptz default now()
);

create table if not exists public.banners (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  image_url text not null,
  full_url text, -- optional larger file for zoom / download
  link text,
  published boolean default true,
  sort int default 0,
  created_at timestamptz default now()
);
alter table public.banners add column if not exists full_url text;

create table if not exists public.popups (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  message text,
  images text[] default '{}',
  link text,
  link_label text,
  published boolean default false,
  sort int default 0,
  created_at timestamptz default now()
);

create table if not exists public.disclosures (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text,
  file_url text,
  url text,
  date date,
  description text,
  published boolean default true,
  sort int default 0,
  created_at timestamptz default now()
);

create table if not exists public.resources (like public.disclosures including all);

create table if not exists public.backgrounds (
  id uuid primary key default gen_random_uuid(),
  slot text unique not null,
  image_url text,
  overlay int not null default 70 check (overlay between 0 and 95),
  published boolean default true,
  sort int default 0,
  created_at timestamptz default now()
);

create table if not exists public.settings (
  id int primary key default 1 check (id = 1),
  phone text, whatsapp text, email text,
  school_address text, office_address text, office_hours text,
  admissions_open boolean default true,
  admission_year text default '2027–28',
  chairman_message text, secretary_message text, about_text text,
  vision_text text, mission_text text,
  published boolean default true
);
alter table public.settings add column if not exists vision_text text;
alter table public.settings add column if not exists mission_text text;
alter table public.settings add column if not exists admission_year text default '2027–28';
alter table public.settings add column if not exists social_links text;

-- Page pictures: admin replacements for the pictures on each page (slots in src/lib/images.ts).
create table if not exists public.site_images (
  key text primary key,
  url text not null,
  published boolean default true,
  updated_at timestamptz default now()
);

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  parent_name text not null check (char_length(parent_name) between 2 and 80),
  phone text not null check (char_length(phone) between 10 and 16),
  email text,
  child_name text,
  class_applying text,
  message text check (char_length(message) <= 1000),
  status text not null default 'new' check (status in ('new','contacted','admitted','closed')),
  created_at timestamptz default now()
);

-- ── Row level security ──────────────────────────────────────────────────────
do $$
declare t text;
begin
  foreach t in array array['notices','events','albums','videos','banners','popups','disclosures','resources','backgrounds','settings','site_images'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "public read published" on public.%I', t);
    execute format('create policy "public read published" on public.%I for select using (published = true or public.is_admin())', t);
    execute format('drop policy if exists "admin write" on public.%I', t);
    execute format('create policy "admin write" on public.%I for all using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

alter table public.enquiries enable row level security;
drop policy if exists "anyone can enquire" on public.enquiries;
create policy "anyone can enquire" on public.enquiries for insert to anon, authenticated with check (status = 'new');
drop policy if exists "admin manage enquiries" on public.enquiries;
create policy "admin manage enquiries" on public.enquiries for all using (public.is_admin()) with check (public.is_admin());

-- ── Storage: public buckets, admin-only writes ──────────────────────────────
insert into storage.buckets (id, name, public) values ('media','media', true) on conflict (id) do nothing;
insert into storage.buckets (id, name, public) values ('docs','docs', true) on conflict (id) do nothing;

drop policy if exists "admin upload" on storage.objects;
create policy "admin upload" on storage.objects for insert to authenticated with check (bucket_id in ('media','docs') and public.is_admin());
drop policy if exists "admin update" on storage.objects;
create policy "admin update" on storage.objects for update to authenticated using (bucket_id in ('media','docs') and public.is_admin());
drop policy if exists "admin delete" on storage.objects;
create policy "admin delete" on storage.objects for delete to authenticated using (bucket_id in ('media','docs') and public.is_admin());

-- ── First admin: replace with the school's login email, then run ────────────
-- insert into public.admins (email) values ('office@example.com');
