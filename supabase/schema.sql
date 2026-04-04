-- Supabase SQL schema for the posts table
-- Run this in the Supabase SQL Editor

create table if not exists public.posts (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  content text not null,
  status text not null default 'draft' check (status in ('draft', 'scheduled', 'posted')),
  scheduled_at timestamptz,
  created_at timestamptz default now() not null
);

-- Enable Row Level Security
alter table public.posts enable row level security;

-- Policy: Users can only see their own posts
create policy "Users can view own posts" on public.posts
  for select using (auth.uid() = user_id);

-- Policy: Users can insert their own posts
create policy "Users can insert own posts" on public.posts
  for insert with check (auth.uid() = user_id);

-- Policy: Users can update their own posts
create policy "Users can update own posts" on public.posts
  for update using (auth.uid() = user_id);

-- Policy: Users can delete their own posts
create policy "Users can delete own posts" on public.posts
  for delete using (auth.uid() = user_id);

-- Index for faster queries
create index if not exists posts_user_id_idx on public.posts(user_id);
create index if not exists posts_status_idx on public.posts(status);
