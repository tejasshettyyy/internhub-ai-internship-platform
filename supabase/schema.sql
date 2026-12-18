-- Run this file in Supabase Dashboard > SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  role text not null default 'student' check (role in ('student','recruiter','admin')),
  college text,
  degree text,
  academic_year text,
  skills text[] not null default '{}',
  resume_path text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.internships (
  id uuid primary key default gen_random_uuid(),
  recruiter_id uuid references public.profiles(id) on delete set null,
  company text not null,
  role text not null,
  category text not null default 'Engineering',
  location text not null,
  mode text not null check (mode in ('Remote','Hybrid','On-site')),
  stipend text,
  duration text,
  skills text[] not null default '{}',
  description text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  internship_id uuid not null references public.internships(id) on delete cascade,
  status text not null default 'Applied' check (status in ('Applied','Shortlisted','Interview','Selected','Rejected')),
  cover_letter text,
  applied_at timestamptz not null default now(),
  unique(student_id, internship_id)
);

create table if not exists public.saved_internships (
  student_id uuid not null references public.profiles(id) on delete cascade,
  internship_id uuid not null references public.internships(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key(student_id, internship_id)
);

create table if not exists public.logbook_entries (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text,
  entry_date date not null default current_date,
  created_at timestamptz not null default now()
);

create table if not exists public.resume_analyses (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  analysis jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.internships enable row level security;
alter table public.applications enable row level security;
alter table public.saved_internships enable row level security;
alter table public.logbook_entries enable row level security;
alter table public.resume_analyses enable row level security;

-- Profiles: users may read and update their own record.
create policy "profiles_select_own" on public.profiles for select using (auth.uid() = id);
create policy "profiles_insert_own" on public.profiles for insert with check (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

-- Active internships are visible to signed-in users; recruiters manage their own listings.
create policy "internships_read_active" on public.internships for select using (is_active = true or recruiter_id = auth.uid());
create policy "internships_recruiter_insert" on public.internships for insert with check (recruiter_id = auth.uid());
create policy "internships_recruiter_update" on public.internships for update using (recruiter_id = auth.uid()) with check (recruiter_id = auth.uid());
create policy "internships_recruiter_delete" on public.internships for delete using (recruiter_id = auth.uid());

-- Students own their applications and saved opportunities.
create policy "applications_read_own" on public.applications for select using (student_id = auth.uid());
create policy "applications_insert_own" on public.applications for insert with check (student_id = auth.uid());
create policy "applications_update_own" on public.applications for update using (student_id = auth.uid()) with check (student_id = auth.uid());
create policy "applications_delete_own" on public.applications for delete using (student_id = auth.uid());
create policy "saved_read_own" on public.saved_internships for select using (student_id = auth.uid());
create policy "saved_insert_own" on public.saved_internships for insert with check (student_id = auth.uid());
create policy "saved_delete_own" on public.saved_internships for delete using (student_id = auth.uid());
create policy "logbook_read_own" on public.logbook_entries for select using (student_id = auth.uid());
create policy "logbook_insert_own" on public.logbook_entries for insert with check (student_id = auth.uid());
create policy "logbook_update_own" on public.logbook_entries for update using (student_id = auth.uid()) with check (student_id = auth.uid());
create policy "logbook_delete_own" on public.logbook_entries for delete using (student_id = auth.uid());
create policy "resume_read_own" on public.resume_analyses for select using (student_id = auth.uid());
create policy "resume_insert_own" on public.resume_analyses for insert with check (student_id = auth.uid());

-- Create a student profile automatically when a new Auth user registers.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, full_name, role)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name',''), 'student')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();
