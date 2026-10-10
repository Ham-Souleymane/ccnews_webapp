create table if not exists public.news_conversation_preferences (
  user_id uuid not null references public.news_profiles (id) on delete cascade,
  person_id uuid not null references public.news_profiles (id) on delete cascade,
  blocked boolean not null default false,
  hidden_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (user_id, person_id),
  constraint news_conversation_preferences_not_self check (user_id <> person_id)
);

alter table public.news_conversation_preferences enable row level security;

create policy "Users manage their own conversation preferences"
  on public.news_conversation_preferences
  for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create or replace function public.prevent_blocked_news_message()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  if exists (
    select 1
    from public.news_conversation_preferences
    where blocked
      and (
        (user_id = new.sender_id and person_id = new.recipient_id)
        or (user_id = new.recipient_id and person_id = new.sender_id)
      )
  ) then
    raise exception 'This conversation is blocked.' using errcode = '42501';
  end if;
  return new;
end;
$$;

drop trigger if exists prevent_blocked_news_message on public.news_messages;
create trigger prevent_blocked_news_message
before insert on public.news_messages
for each row execute function public.prevent_blocked_news_message();

do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
    and not exists (
      select 1 from pg_publication_tables
      where pubname = 'supabase_realtime'
        and schemaname = 'public'
        and tablename = 'news_conversation_preferences'
    ) then
    alter publication supabase_realtime add table public.news_conversation_preferences;
  end if;
end
$$;
