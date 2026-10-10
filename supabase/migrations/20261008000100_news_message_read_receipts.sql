alter table public.news_messages
  add column if not exists read_at timestamptz;

create index if not exists news_messages_unread_thread_idx
  on public.news_messages (recipient_id, sender_id, created_at)
  where read_at is null;

create or replace function public.mark_news_messages_read(p_sender_id uuid)
returns void
language plpgsql
security definer set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Authentication is required.' using errcode = '42501';
  end if;

  update public.news_messages
  set read_at = now()
  where sender_id = p_sender_id
    and recipient_id = auth.uid()
    and read_at is null;
end;
$$;

revoke all on function public.mark_news_messages_read(uuid) from public;
grant execute on function public.mark_news_messages_read(uuid) to authenticated;
