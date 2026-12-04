-- Run in the target project's Supabase SQL Editor after configuring Edge Function secrets.
-- Vault requires pocketpulse_project_url and pocketpulse_cron_secret.
do $$
begin
  if not exists (
    select 1 from vault.decrypted_secrets
    where name = 'pocketpulse_project_url' and decrypted_secret ~ '^https://[a-z0-9]+[.]supabase[.]co/?$'
  ) or not exists (
    select 1 from vault.decrypted_secrets
    where name = 'pocketpulse_cron_secret' and length(decrypted_secret) > 0
  ) then
    raise exception 'Set pocketpulse_project_url and pocketpulse_cron_secret in Supabase Vault first';
  end if;
end
$$;

select cron.schedule(
  'pocketpulse-nightly-reminders',
  '0 13 * * *',
  $job$
    select net.http_post(
      url := rtrim(project.decrypted_secret, '/') || '/functions/v1/nightly-reminders',
      headers := jsonb_build_object('Content-Type', 'application/json', 'Authorization', 'Bearer ' || secret.decrypted_secret),
      body := '{}'::jsonb
    )
    from vault.decrypted_secrets project
    cross join vault.decrypted_secrets secret
    where project.name = 'pocketpulse_project_url' and secret.name = 'pocketpulse_cron_secret';
  $job$
);
