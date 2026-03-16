-- AI Lab Result Explainer — Supabase Schema
-- Run this in the Supabase SQL Editor

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles table (extends Supabase auth.users)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text unique not null,
  name text,
  plan text not null default 'free' check (plan in ('free', 'pro', 'doctor')),
  reports_used_this_month integer not null default 0,
  paddle_customer_id text,
  paddle_subscription_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, name)
  values (new.id, new.email, new.raw_user_meta_data->>'name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Reports table
create table public.reports (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  title text not null,
  type text not null default 'manual' check (type in ('pdf', 'image', 'manual')),
  status text not null default 'analyzed' check (status in ('pending', 'analyzing', 'analyzed', 'error')),
  results jsonb not null default '[]',
  health_score integer check (health_score between 0 and 100),
  ai_summary text,
  recommendations jsonb default '[]',
  questions jsonb default '[]',
  file_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Create indexes
create index reports_user_id_idx on public.reports(user_id);
create index reports_created_at_idx on public.reports(created_at desc);

-- Row Level Security
alter table public.profiles enable row level security;
alter table public.reports enable row level security;

-- Profiles: users can only see and edit their own profile
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Reports: users can only see their own reports
create policy "Users can view own reports"
  on public.reports for select
  using (auth.uid() = user_id);

create policy "Users can create reports"
  on public.reports for insert
  with check (auth.uid() = user_id);

create policy "Users can delete own reports"
  on public.reports for delete
  using (auth.uid() = user_id);

-- Function to reset monthly report count
create or replace function reset_monthly_reports()
returns void as $$
begin
  update public.profiles
  set reports_used_this_month = 0, updated_at = now();
end;
$$ language plpgsql;

-- Storage bucket for lab report files
insert into storage.buckets (id, name, public) values ('lab-reports', 'lab-reports', false);

-- Storage policy: users can only access their own files
create policy "Users can upload their own reports"
  on storage.objects for insert
  with check (bucket_id = 'lab-reports' and auth.uid()::text = (storage.foldername(name))[1]);

create policy "Users can view their own reports"
  on storage.objects for select
  using (bucket_id = 'lab-reports' and auth.uid()::text = (storage.foldername(name))[1]);

create policy "Users can delete their own reports"
  on storage.objects for delete
  using (bucket_id = 'lab-reports' and auth.uid()::text = (storage.foldername(name))[1]);
