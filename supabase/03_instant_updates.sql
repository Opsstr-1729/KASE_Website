-- =====================================================================
-- KASE website – instant updates (optional but recommended)
-- Without this, edits appear on the website within 5 minutes.
-- With it, Supabase tells the website to refresh within seconds of any change.
--
-- BEFORE RUNNING: replace the two values marked ▶ below:
--   ▶ SITE_URL – your live address, e.g. https://kasewebsite.vercel.app
--   ▶ SECRET   – the same value as REVALIDATE_SECRET in Vercel's environment variables
-- =====================================================================

create extension if not exists pg_net with schema extensions;
create schema if not exists private;

create or replace function private.notify_site_refresh()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform net.http_post(
    url     := 'https://kasewebsite.vercel.app/api/revalidate',           -- ▶ SITE_URL + /api/revalidate
    headers := jsonb_build_object(
                 'Content-Type', 'application/json',
                 'x-revalidate-secret', 'REPLACE-WITH-YOUR-REVALIDATE-SECRET'   -- ▶ SECRET
               ),
    body    := jsonb_build_object('table', tg_table_name, 'op', tg_op)
  );
  return null;
end $$;

revoke all on function private.notify_site_refresh() from public, anon, authenticated;

do $$
declare t text;
begin
  foreach t in array array['settings','pages','ticker_items','leaders','highlights','login_links','board_members',
    'team_groups','team_members','activities','centres','partners','providers','notifications','publications',
    'content_blocks','stat_items','sector_stats','rti_officers','social_links','gallery_items','blog_posts']
  loop
    execute format('drop trigger if exists refresh_site on public.%I', t);
    execute format('create trigger refresh_site after insert or update or delete on public.%I
                    for each statement execute function private.notify_site_refresh()', t);
  end loop;
end $$;
