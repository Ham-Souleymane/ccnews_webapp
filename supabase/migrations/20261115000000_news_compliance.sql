-- ============================================================
-- Google Play "News and Magazines" policy compliance columns
-- Migration: 20261115000000_news_compliance.sql
-- ============================================================

-- 1. Add source / publication fields to news_posts
alter table public.news_posts
  add column if not exists source_name text,
  add column if not exists source_url  text,
  add column if not exists published_at timestamptz,
  add column if not exists updated_at   timestamptz;

-- 2. Add author role + name parts to news_profiles
alter table public.news_profiles
  add column if not exists first_name  text,
  add column if not exists middle_name text,
  add column if not exists last_name   text,
  add column if not exists role        text
    check (role in ('contributor','journalist','editor','admin'))
    default 'contributor';

-- 3. Backfill published_at = created_at for every existing post
update public.news_posts
set published_at = created_at
where published_at is null;

-- 4. Backfill source_name = author display name for every existing post
update public.news_posts p
set source_name = (
  select name
  from public.news_profiles
  where id = p.author_id
)
where source_name is null;

-- 5. Index for feed queries ordered by publication date
create index if not exists news_posts_published_at_idx
  on public.news_posts (published_at desc nulls last);

