# Supabase setup

The client URL and publishable key are in the ignored `.env.local` file. The publishable key is safe for browser use; never put a service-role key in a `VITE_` variable.

## Database and media

Apply [`supabase/migrations/20261006000000_news_app.sql`](supabase/migrations/20261006000000_news_app.sql) in the Supabase SQL Editor. It creates the news tables, profile-on-signup trigger, row-level security policies, and the public `news-media` bucket with user-folder write restrictions.

Restart the Vite dev server after changing environment variables. Email/password registration is available immediately; email confirmation follows your Supabase Auth settings.

## Google, Apple, and phone sign-in

Enable Google and Apple under **Authentication → Sign In / Providers**, add each provider's client credentials, and register the deployed app URL as a redirect URL. The app redirects OAuth back to `/`.

Phone sign-in requires an SMS provider configured under **Authentication → Providers**. The phone number must include a country code and may require the provider's confirmation flow.

## Automatic expiry cleanup

Expired posts are hidden from feed queries by row-level security. To also remove their uploaded media and database rows on a schedule, deploy `supabase/functions/cleanup-expired-news/index.ts` as the `cleanup-expired-news` Edge Function. Set the function secret `SUPABASE_SERVICE_ROLE_KEY` in the Supabase dashboard; do not add it to `.env.local` or expose it to the browser.

Enable the `pg_cron`, `pg_net`, and `supabase_vault` database extensions. In the SQL Editor, add the project URL and service-role key to Vault (paste the key directly into the dashboard, never into chat):

```sql
select vault.create_secret('https://jneuqqdhrjgozvisnrou.supabase.co', 'news_project_url');
select vault.create_secret('PASTE_SERVICE_ROLE_KEY_HERE', 'news_service_role_key');
```

Then schedule cleanup every ten minutes:

```sql
select cron.schedule(
  'cleanup-expired-news-every-10-minutes',
  '*/10 * * * *',
  $$
    select net.http_post(
      url := (select decrypted_secret from vault.decrypted_secrets where name = 'news_project_url') || '/functions/v1/cleanup-expired-news',
      headers := jsonb_build_object(
        'Authorization', 'Bearer ' || (select decrypted_secret from vault.decrypted_secrets where name = 'news_service_role_key'),
        'Content-Type', 'application/json'
      ),
      body := '{}'::jsonb
    );
  $$
);
```
