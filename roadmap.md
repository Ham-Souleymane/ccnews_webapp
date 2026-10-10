# Nawa news app
- [x] Fix page-specific headers, mobile screen sizing, scrollbars, and clipped pickers.
- [x] Add settings and edit-profile pages with photo and banner uploads.
- [x] Improve map, chat, navigation, following and reaction motion and sounds.
- [x] Verify the revised flows and mobile layouts.
- [x] Replace accounting screens with multilingual civilian news navigation and role-first onboarding.
- [x] Create glass feed, media posts, reactions, comments, shares, follows, and profiles.
- [x] Add Supabase email/phone auth and Google/Apple OAuth flows.
- [x] Persist profiles, posts, comments, reactions, saves, follows, events, attendance, messages, and uploaded media.
- [x] Use live Algiers event coordinates, MapLibre geolocation, and Supabase Realtime updates.
- [x] Add light/dark theme, compact flag language menu, and the journalist maintenance destination.
- [x] Add scheduled cleanup for expired posts and their uploaded media.
- [x] Verify production build, changed-file lint, responsive map, theme switching, signup UI, and Arabic direction.

Supabase setup remains: apply `supabase/migrations/20261006000000_news_app.sql`, enable Google/Apple OAuth and an SMS provider in Supabase Auth, and deploy/schedule `cleanup-expired-news`. See `SUPABASE_SETUP.md`. Until the migration is applied, database actions will show the Supabase error in the app.
