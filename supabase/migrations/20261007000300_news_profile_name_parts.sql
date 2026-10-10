alter table public.news_profiles
  add column if not exists first_name text not null default '',
  add column if not exists middle_name text not null default '',
  add column if not exists last_name text not null default '';

update public.news_profiles as profile
set
  first_name = name_parts.parts[1],
  middle_name = case
    when array_length(name_parts.parts, 1) > 2
      then array_to_string(name_parts.parts[2:array_length(name_parts.parts, 1) - 1], ' ')
    else ''
  end,
  last_name = case
    when array_length(name_parts.parts, 1) > 1
      then name_parts.parts[array_length(name_parts.parts, 1)]
    else ''
  end
from (
  select id, regexp_split_to_array(trim(name), '[[:space:]]+') as parts
  from public.news_profiles
  where trim(name) <> ''
) as name_parts
where profile.id = name_parts.id
  and profile.first_name = ''
  and profile.middle_name = ''
  and profile.last_name = '';