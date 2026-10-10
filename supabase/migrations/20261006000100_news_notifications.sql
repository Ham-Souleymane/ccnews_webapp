create table if not exists public.news_notifications (
  id uuid primary key default gen_random_uuid(),
  recipient_id uuid not null references public.news_profiles (id) on delete cascade,
  actor_id uuid not null references public.news_profiles (id) on delete cascade,
  kind text not null check (kind in ('reaction', 'comment', 'follow', 'event', 'message')),
  entity_id uuid not null,
  created_at timestamptz not null default now(),
  read_at timestamptz
);

create index if not exists news_notifications_recipient_idx
  on public.news_notifications (recipient_id, created_at desc);

alter table public.news_notifications enable row level security;

create policy "Users read their own news notifications"
  on public.news_notifications for select to authenticated
  using (auth.uid() = recipient_id);

create policy "Users mark their own news notifications read"
  on public.news_notifications for update to authenticated
  using (auth.uid() = recipient_id)
  with check (auth.uid() = recipient_id);

do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
    and not exists (
      select 1 from pg_publication_tables
      where pubname = 'supabase_realtime'
        and schemaname = 'public'
        and tablename = 'news_notifications'
    ) then
    alter publication supabase_realtime add table public.news_notifications;
  end if;
end
$$;

create or replace function public.notify_news_comment()
returns trigger language plpgsql security definer set search_path = '' as $$
declare post_author uuid;
begin
  select author_id into post_author from public.news_posts where id = new.post_id;
  if post_author is not null and post_author <> new.author_id then
    insert into public.news_notifications (recipient_id, actor_id, kind, entity_id)
    values (post_author, new.author_id, 'comment', new.post_id);
  end if;
  return new;
end;
$$;

create or replace function public.notify_news_reaction()
returns trigger language plpgsql security definer set search_path = '' as $$
declare post_author uuid;
begin
  select author_id into post_author from public.news_posts where id = new.post_id;
  if post_author is not null and post_author <> new.user_id then
    insert into public.news_notifications (recipient_id, actor_id, kind, entity_id)
    values (post_author, new.user_id, 'reaction', new.post_id);
  end if;
  return new;
end;
$$;

create or replace function public.notify_news_follow()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.news_notifications (recipient_id, actor_id, kind, entity_id)
  values (new.followed_id, new.follower_id, 'follow', new.follower_id);
  return new;
end;
$$;

create or replace function public.notify_news_event_attendee()
returns trigger language plpgsql security definer set search_path = '' as $$
declare event_author uuid;
begin
  select author_id into event_author from public.news_events where id = new.event_id;
  if event_author is not null and event_author <> new.user_id then
    insert into public.news_notifications (recipient_id, actor_id, kind, entity_id)
    values (event_author, new.user_id, 'event', new.event_id);
  end if;
  return new;
end;
$$;

create or replace function public.notify_news_message()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.news_notifications (recipient_id, actor_id, kind, entity_id)
  values (new.recipient_id, new.sender_id, 'message', new.id);
  return new;
end;
$$;

drop trigger if exists news_comment_notification on public.news_comments;
create trigger news_comment_notification after insert on public.news_comments
for each row execute function public.notify_news_comment();

drop trigger if exists news_reaction_notification on public.news_reactions;
create trigger news_reaction_notification after insert on public.news_reactions
for each row execute function public.notify_news_reaction();

drop trigger if exists news_follow_notification on public.news_follows;
create trigger news_follow_notification after insert on public.news_follows
for each row execute function public.notify_news_follow();

drop trigger if exists news_event_attendee_notification on public.news_event_attendees;
create trigger news_event_attendee_notification after insert on public.news_event_attendees
for each row execute function public.notify_news_event_attendee();

drop trigger if exists news_message_notification on public.news_messages;
create trigger news_message_notification after insert on public.news_messages
for each row execute function public.notify_news_message();