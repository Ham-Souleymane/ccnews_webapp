alter table public.news_comments
  add column if not exists parent_comment_id uuid references public.news_comments (id) on delete cascade;

create index if not exists news_comments_parent_idx
  on public.news_comments (post_id, parent_comment_id, created_at);

create table if not exists public.news_comment_reactions (
  comment_id uuid not null references public.news_comments (id) on delete cascade,
  user_id uuid not null references public.news_profiles (id) on delete cascade,
  emoji text not null default '👍',
  created_at timestamptz not null default now(),
  primary key (comment_id, user_id)
);

create index if not exists news_comment_reactions_comment_idx
  on public.news_comment_reactions (comment_id, created_at);

alter table public.news_comment_reactions enable row level security;

do $$
begin
  if not exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'news_comment_reactions'
      and policyname = 'News comment reactions are visible'
  ) then
    create policy "News comment reactions are visible"
      on public.news_comment_reactions for select using (true);
  end if;

  if not exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'news_comment_reactions'
      and policyname = 'Users manage their own comment reactions'
  ) then
    create policy "Users manage their own comment reactions"
      on public.news_comment_reactions for all to authenticated
      using (auth.uid() = user_id)
      with check (auth.uid() = user_id);
  end if;
end
$$;

do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
    and not exists (
      select 1 from pg_publication_tables
      where pubname = 'supabase_realtime'
        and schemaname = 'public'
        and tablename = 'news_comment_reactions'
    ) then
    execute 'alter publication supabase_realtime add table public.news_comment_reactions';
  end if;
end
$$;
