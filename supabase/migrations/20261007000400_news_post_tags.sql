alter table public.news_posts
  add column if not exists tags text[] not null default '{}';

create index if not exists news_posts_tags_idx
  on public.news_posts using gin (tags);