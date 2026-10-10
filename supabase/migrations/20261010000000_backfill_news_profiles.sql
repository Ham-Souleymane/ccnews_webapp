insert into public.news_profiles (id, name, handle)
select
  users.id,
  coalesce(
    nullif(users.raw_user_meta_data ->> 'name', ''),
    nullif(split_part(coalesce(users.email, ''), '@', 1), ''),
    'Citizen'
  ),
  trim(
    both '-' from lower(
      regexp_replace(
        coalesce(
          nullif(users.raw_user_meta_data ->> 'name', ''),
          nullif(split_part(coalesce(users.email, ''), '@', 1), ''),
          'citizen'
        ),
        '[^a-zA-Z0-9]+',
        '-',
        'g'
      )
    )
  ) || '-' || left(replace(users.id::text, '-', ''), 6)
from auth.users as users
where not exists (
  select 1
  from public.news_profiles as profiles
  where profiles.id = users.id
)
on conflict (id) do nothing;