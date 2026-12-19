// Server-side content loader. Every page calls getContent(); React's cache()
// makes sure the database is queried only once per page render.
//
// Freshness: results are cached by Next.js under the tag "content" for at most
// REVALIDATE_SECONDS, and /api/revalidate clears that tag the moment Supabase
// reports a change (see supabase/03_instant_updates.sql).

import { cache } from 'react';
import { createClient } from '@supabase/supabase-js';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

export const REVALIDATE_SECONDS = 300;
export const CONTENT_TAG = 'content';

const TABLES = [
  'settings', 'pages', 'ticker_items', 'leaders', 'highlights', 'login_links', 'board_members',
  'team_groups', 'team_members', 'activities', 'centres', 'partners', 'providers', 'notifications',
  'publications', 'content_blocks', 'stat_items', 'sector_stats', 'rti_officers', 'social_links',
  'gallery_items', 'blog_posts',
];
const UNSORTED = new Set(['settings']);
const KEY_COLUMN = { pages: 'slug' }; // tables whose primary key is not "id"

export const isLocalMode = () => process.env.CONTENT_SOURCE === 'local';
export const hasSupabase = () => Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

async function loadLocal() {
  const file = path.join(process.cwd(), 'supabase', 'seed-data.json');
  const data = JSON.parse(await readFile(file, 'utf8'));
  for (const t of TABLES) (data[t] ||= []).forEach((r, i) => { r.id ??= i + 1; r.is_active ??= true; });
  for (const t of TABLES) if (!UNSORTED.has(t)) data[t].sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0) || a.id - b.id); // same order as Supabase
  return data;
}

async function loadSupabase() {
  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init = {}) =>
        fetch(input, { ...init, next: { revalidate: REVALIDATE_SECONDS, tags: [CONTENT_TAG] } }),
    },
  });
  const results = await Promise.all(TABLES.map(async (t) => {
    let q = sb.from(t).select('*');
    if (!UNSORTED.has(t)) q = q.order('sort', { ascending: true }).order(KEY_COLUMN[t] || 'id', { ascending: true });
    const { data, error } = await q;
    if (error) { console.error(`[content] ${t}: ${error.message}`); return [t, []]; }
    return [t, data || []];
  }));
  return Object.fromEntries(results);
}

const active = (rows) => (rows || []).filter((r) => r.is_active !== false);

function shape(raw) {
  const settings = Object.fromEntries((raw.settings || []).map((r) => [r.key, r.value]));
  const pages = Object.fromEntries((raw.pages || []).map((r) => [r.slug, r]));
  const members = active(raw.team_members);
  const teamGroups = (raw.team_groups || []).map((g) => ({ ...g, people: members.filter((m) => m.group_id === g.id) }))
    .filter((g) => g.people.length);
  return {
    settings,
    pages,
    ticker: active(raw.ticker_items),
    leaders: active(raw.leaders),
    highlights: active(raw.highlights),
    logins: active(raw.login_links),
    board: active(raw.board_members),
    teamGroups,
    activities: active(raw.activities),
    centres: active(raw.centres),
    partners: active(raw.partners),
    providers: active(raw.providers),
    notifications: active(raw.notifications),
    publications: active(raw.publications),
    blocks: active(raw.content_blocks),
    stats: active(raw.stat_items),
    sectors: active(raw.sector_stats),
    rti: raw.rti_officers || [],
    social: active(raw.social_links),
    gallery: active(raw.gallery_items),
    posts: active(raw.blog_posts),
  };
}

export const getContent = cache(async () => {
  try {
    if (isLocalMode()) return shape(await loadLocal());
    if (!hasSupabase()) {
      console.warn('[content] Supabase environment variables are missing – rendering without content.');
      return shape({});
    }
    return shape(await loadSupabase());
  } catch (e) {
    console.error('[content] failed to load:', e);
    return shape({});
  }
});

/** Blocks for one page/section, in order. */
export const blocksFor = (c, page, section) => c.blocks.filter((b) => b.page === page && b.section === section);
export const statsFor = (c, page, section) => c.stats.filter((s) => s.page === page && s.section === section);
export const pageMeta = (c, slug, fallbackTitle) => c.pages[slug] || { slug, title: fallbackTitle, parent: '', intro: '' };
