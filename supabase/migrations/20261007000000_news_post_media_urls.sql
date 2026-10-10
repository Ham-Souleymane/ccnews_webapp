alter table public.news_posts
  add column if not exists media_urls text[] not null default '{}';

update public.news_posts
set media_urls = array[media_url]
where media_type = 'image'
  and media_url is not null
  and cardinality(media_urls) = 0;