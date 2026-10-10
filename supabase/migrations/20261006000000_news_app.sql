create extension if not exists pgcrypto;

create table if not exists public.news_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text not null default 'Citizen',
  handle text not null unique,
  bio text not null default '',
  city text not null default '',
  avatar_url text,
  banner_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.news_posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.news_profiles (id) on delete cascade,
  body text not null default '',
  media_url text,
  media_type text check (media_type in ('image', 'video')),
  location text,
  latitude double precision,
  longitude double precision,
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  constraint news_posts_content check (length(trim(body)) > 0 or media_url is not null)
);

create table if not exists public.news_comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.news_posts (id) on delete cascade,
  author_id uuid not null references public.news_profiles (id) on delete cascade,
  body text not null check (length(trim(body)) > 0),
  created_at timestamptz not null default now()
);

create table if not exists public.news_reactions (
  post_id uuid not null references public.news_posts (id) on delete cascade,
  user_id uuid not null references public.news_profiles (id) on delete cascade,
  emoji text not null default '❤️',
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

create table if not exists public.news_saves (
  post_id uuid not null references public.news_posts (id) on delete cascade,
  user_id uuid not null references public.news_profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

create table if not exists public.news_follows (
  follower_id uuid not null references public.news_profiles (id) on delete cascade,
  followed_id uuid not null references public.news_profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (follower_id, followed_id),
  constraint news_follows_not_self check (follower_id <> followed_id)
);

create table if not exists public.news_events (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.news_profiles (id) on delete cascade,
  title text not null check (length(trim(title)) > 0),
  details text not null default '',
  location text not null,
  latitude double precision not null,
  longitude double precision not null,
  category text not null default 'Community',
  image_url text,
  starts_at timestamptz not null,
  ends_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.news_event_attendees (
  event_id uuid not null references public.news_events (id) on delete cascade,
  user_id uuid not null references public.news_profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (event_id, user_id)
);

create table if not exists public.news_messages (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references public.news_profiles (id) on delete cascade,
  recipient_id uuid not null references public.news_profiles (id) on delete cascade,
  body text not null check (length(trim(body)) > 0),
  created_at timestamptz not null default now(),
  constraint news_messages_not_self check (sender_id <> recipient_id)
);

create index if not exists news_posts_feed_idx on public.news_posts (created_at desc);
create index if not exists news_posts_author_idx on public.news_posts (author_id, created_at desc);
create index if not exists news_comments_post_idx on public.news_comments (post_id, created_at);
create index if not exists news_events_start_idx on public.news_events (starts_at);
create index if not exists news_messages_thread_idx on public.news_messages (sender_id, recipient_id, created_at);

do $$
declare
  table_name text;
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    foreach table_name in array array[
      'news_profiles', 'news_posts', 'news_comments', 'news_reactions',
      'news_saves', 'news_follows', 'news_events', 'news_event_attendees', 'news_messages'
    ] loop
      if not exists (
        select 1 from pg_publication_tables
        where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = table_name
      ) then
        execute format('alter publication supabase_realtime add table public.%I', table_name);
      end if;
    end loop;
  end if;
end
$$;

create or replace function public.create_news_profile()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
declare
  base_handle text;
begin
  base_handle := lower(regexp_replace(coalesce(new.raw_user_meta_data ->> 'name', split_part(new.email, '@', 1), 'citizen'), '[^a-zA-Z0-9]+', '-', 'g'));
  insert into public.news_profiles (id, name, handle)
  values (
    new.id,
    coalesce(nullif(new.raw_user_meta_data ->> 'name', ''), split_part(new.email, '@', 1), 'Citizen'),
    trim(both '-' from base_handle) || '-' || left(replace(new.id::text, '-', ''), 6)
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_news_profile on auth.users;
create trigger on_auth_user_created_news_profile
after insert on auth.users
for each row execute procedure public.create_news_profile();

alter table public.news_profiles enable row level security;
alter table public.news_posts enable row level security;
alter table public.news_comments enable row level security;
alter table public.news_reactions enable row level security;
alter table public.news_saves enable row level security;
alter table public.news_follows enable row level security;
alter table public.news_events enable row level security;
alter table public.news_event_attendees enable row level security;
alter table public.news_messages enable row level security;

create policy "News profiles are visible" on public.news_profiles for select using (true);
create policy "Users create their own news profile" on public.news_profiles for insert with check (auth.uid() = id);
create policy "Users update their own news profile" on public.news_profiles for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "Unexpired news posts are visible" on public.news_posts for select using (expires_at is null or expires_at > now());
create policy "Authenticated users publish news posts" on public.news_posts for insert to authenticated with check (auth.uid() = author_id);
create policy "Authors update their news posts" on public.news_posts for update to authenticated using (auth.uid() = author_id) with check (auth.uid() = author_id);
create policy "Authors delete their news posts" on public.news_posts for delete to authenticated using (auth.uid() = author_id);

create policy "News comments are visible" on public.news_comments for select using (true);
create policy "Authenticated users comment" on public.news_comments for insert to authenticated with check (auth.uid() = author_id);
create policy "Authors delete their comments" on public.news_comments for delete to authenticated using (auth.uid() = author_id);

create policy "News reactions are visible" on public.news_reactions for select using (true);
create policy "Users manage their own reactions" on public.news_reactions for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage their saved posts" on public.news_saves for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Follows are visible" on public.news_follows for select using (true);
create policy "Users manage their own follows" on public.news_follows for all to authenticated using (auth.uid() = follower_id) with check (auth.uid() = follower_id);

create policy "News events are visible" on public.news_events for select using (ends_at is null or ends_at > now());
create policy "Authenticated users create events" on public.news_events for insert to authenticated with check (auth.uid() = author_id);
create policy "Authors update their events" on public.news_events for update to authenticated using (auth.uid() = author_id) with check (auth.uid() = author_id);
create policy "Authors delete their events" on public.news_events for delete to authenticated using (auth.uid() = author_id);
create policy "Event attendance is visible" on public.news_event_attendees for select using (true);
create policy "Users manage their event attendance" on public.news_event_attendees for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users read their own messages" on public.news_messages for select to authenticated using (auth.uid() in (sender_id, recipient_id));
create policy "Users send messages as themselves" on public.news_messages for insert to authenticated with check (auth.uid() = sender_id);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('news-media', 'news-media', true, 104857600, array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'video/mp4', 'video/webm', 'video/quicktime'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

create policy "News media is publicly readable" on storage.objects for select using (bucket_id = 'news-media');
create policy "Users upload their own news media" on storage.objects for insert to authenticated with check (bucket_id = 'news-media' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "Users update their own news media" on storage.objects for update to authenticated using (bucket_id = 'news-media' and (storage.foldername(name))[1] = auth.uid()::text) with check (bucket_id = 'news-media' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "Users delete their own news media" on storage.objects for delete to authenticated using (bucket_id = 'news-media' and (storage.foldername(name))[1] = auth.uid()::text);
