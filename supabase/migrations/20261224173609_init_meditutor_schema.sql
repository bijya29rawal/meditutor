-- MediTutor schema snapshot, exported from the live Supabase project
-- (ref pltwsqrmmwehvixubdgd) on 2026-12-24.
--
-- KNOWN ISSUES:
--   * Two triggers on auth.users both insert into public.profiles for the
--     same new user (on_auth_user_created and on_signup). Signup fails.
--   * handle_new_user() inserts an "email" column that public.profiles does
--     not have.

-- ===== Tables =====

create table public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  full_name   text,
  semester    integer default 1 check (semester >= 1 and semester <= 8),
  role        text not null default 'student'
              check (role in ('student', 'contributor', 'admin')),
  created_at  timestamptz default now()
);

create table public.study_packs (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  title       text not null,
  series      text,
  subject     text not null,
  description text,
  page_count  integer not null default 1,
  difficulty  text not null default 'intro',
  tags        text[] not null default '{}',
  created_at  timestamptz not null default now()
);

create table public.saved_packs (
  user_id    uuid not null references auth.users(id) on delete cascade,
  pack_id    uuid not null references public.study_packs(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, pack_id)
);

create table public.pack_progress (
  user_id      uuid not null references auth.users(id) on delete cascade,
  pack_id      uuid not null references public.study_packs(id) on delete cascade,
  progress_pct integer not null default 0 check (progress_pct >= 0 and progress_pct <= 100),
  last_page    integer not null default 1,
  updated_at   timestamptz not null default now(),
  primary key (user_id, pack_id)
);

-- ===== Row-level security =====

alter table public.profiles      enable row level security;
alter table public.study_packs   enable row level security;
alter table public.saved_packs   enable row level security;
alter table public.pack_progress enable row level security;

create policy "Profiles are viewable by owner" on public.profiles
  for select using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles
  for insert with check (auth.uid() = id);
create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id);
create policy own_read on public.profiles
  for select using ((id = auth.uid()) or public.is_admin());
create policy own_update on public.profiles
  for update using (id = auth.uid());

create policy "Study packs are publicly readable" on public.study_packs
  for select using (true);

create policy "Saved packs visible to owner" on public.saved_packs
  for select using (auth.uid() = user_id);
create policy "Users can save packs" on public.saved_packs
  for insert with check (auth.uid() = user_id);
create policy "Users can unsave packs" on public.saved_packs
  for delete using (auth.uid() = user_id);

create policy "Progress visible to owner" on public.pack_progress
  for select using (auth.uid() = user_id);
create policy "Users can record progress" on public.pack_progress
  for insert with check (auth.uid() = user_id);
create policy "Users can update progress" on public.pack_progress
  for update using (auth.uid() = user_id);
create policy "Users can delete progress" on public.pack_progress
  for delete using (auth.uid() = user_id);

-- ===== Functions and triggers =====

create or replace function public.is_admin()
returns boolean
language sql stable security definer
set search_path to ''
as $function$
  select exists(select 1 from public.profiles where id = auth.uid() and role = 'admin')
$function$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql security definer
set search_path to 'public'
as $function$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name')
  on conflict (id) do nothing;
  return new;
end;
$function$;

create or replace function public.new_user()
returns trigger
language plpgsql security definer
set search_path to ''
as $function$
begin
  insert into public.profiles (id, full_name, semester)
  values (new.id, new.raw_user_meta_data->>'full_name',
          coalesce((new.raw_user_meta_data->>'semester')::int, 1));
  return new;
end;
$function$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create trigger on_signup
  after insert on auth.users
  for each row execute function public.new_user();

-- ===== Seed data =====

insert into public.study_packs
  (slug, title, series, subject, description, page_count, difficulty, tags, created_at)
values
  ('the-exam-edit', 'The exam edit', 'The Quick Study Series', 'Biology',
   'Lecture notes + revision sheets for exam crunch time.', 3, 'intermediate',
   array['lecture-notes','revision'], '2026-12-24 17:36:09.176313+00'),
  ('calculus-crash', 'Calculus crash course', 'The Quick Study Series', 'Calculus',
   'Derivatives, integrals and limits in plain language.', 4, 'beginner',
   array['lecture-notes','quick-sheets'], '2026-12-24 17:36:09.176313+00'),
  ('psych-essentials', 'Psychology essentials', 'The Quick Study Series', 'Psychology',
   'Core theories and studies for first-year psych.', 5, 'intro',
   array['revision','exam-prep'], '2026-12-24 17:36:09.176313+00'),
  ('anatomy-atlas', 'Anatomy atlas', 'The Quick Study Series', 'Biology',
   'Labeled systems and quick-reference diagrams.', 6, 'advanced',
   array['lecture-notes','exam-prep'], '2026-12-24 17:36:09.176313+00')
on conflict (slug) do nothing;
