# KASE – Kerala Academy for Skills Excellence (website)

Website for the State Skill Development Mission, Government of Kerala.
Built with **Next.js (React)**, content stored in **Supabase**, deployed on **Vercel**.

- Every page has a real address: `/about`, `/board`, `/team`, `/centres-of-excellence`, `/pmkvy`,
  `/notifications`, `/newsletter`, `/reports`, `/partner`, plus "coming soon" pages such as `/gallery`.
  Old links like `/#pmkvy` redirect automatically.
- All text, people, logos, links and figures come from the database – nothing needs a code change to update.
- Pages refresh automatically: within seconds if instant updates are set up (step 4), otherwise within 5 minutes.

---

## One-time setup

### 1. Create the database (Supabase)
In the Supabase dashboard open **SQL Editor → New query**, then paste and **Run** each file in order:

| File | What it does |
|---|---|
| `supabase/01_schema.sql` | Creates the tables, security rules and the public `media` storage bucket. Safe to re-run. |
| `supabase/02_seed.sql` | Loads the current website content. **Run once** – re-running replaces all content. |

### 2. Connect Vercel
In Vercel → your project → **Settings**:
1. **Build and Deployment → Root Directory**: leave **empty** (the app is at the top of the repository).
2. **Build and Deployment → Framework Preset**: **Next.js** (Vercel usually detects this).
3. **Environment Variables** – add for *Production* and *Preview*:

| Name | Value |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://oqqhhefmnlgcharhcdfc.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | the **publishable** key from Supabase → Project Settings → API Keys |
| `REVALIDATE_SECRET` | any long random text (keep it private) |
| `NEXT_PUBLIC_SITE_URL` | your live address, e.g. `https://kasewebsite.vercel.app` (optional) |

Never put the Supabase **secret / service_role** key in Vercel or in this repository.

### 3. Deploy
Push to `main` (or merge a pull request). Vercel builds and publishes automatically.

### 4. Instant updates (recommended)
Open `supabase/03_instant_updates.sql`, replace the website address and the secret (same value as
`REVALIDATE_SECRET`), then run it in the SQL Editor. From then on, every edit in Supabase refreshes the
website within seconds.

---

## Editing content

Edit in Supabase → **Table Editor**. Each row has `sort` (display order) and usually `is_active`
(untick to hide without deleting).

| What you see on the site | Table |
|---|---|
| "Latest" scrolling announcements | `ticker_items` |
| Leadership slideshow (photo, name, role, message) | `leaders` |
| Highlights photo slider | `highlights` |
| Login buttons | `login_links` (icons: house, person, shield, star, bank, group, pin) |
| Board of Directors | `board_members` (`grp`: lead, member, office) |
| Our Team | `team_groups` and `team_members` |
| Our activities cards | `activities` |
| Centres of Excellence (home cards and detail tabs) | `centres` |
| MoU partners strip | `partners` |
| Accredited training providers logo wall | `providers` |
| Notifications | `notifications` (category: Tenders, Circulars, Careers, Announcements) |
| Newsletters and reports | `publications` (`kind`: newsletter or report); the Newsletter and Reports pages also show the Google Drive folders in `settings` → `newsletter_drive_folder` / `reports_drive_folder` |
| About page, PMKVY text, accordions and statistics tabs | `content_blocks` |
| PMKVY headline figures and allocations | `stat_items` |
| PMKVY sector table | `sector_stats` |
| Page titles, intros, "coming soon" pages | `pages` (untick `coming_soon` once a page is built) |
| Home About text, vision/mission/goal, contact details, form dropdowns | `settings` |
| RTI officers / social links (footer) | `rti_officers` / `social_links` |
| Partner Us form submissions | `enquiries` (read-only for the public) |

### Adding photos, logos and PDFs
1. Supabase → **Storage → media → Upload file**.
2. Click the file → **Get URL** (public URL).
3. Paste that URL into the matching column (`photo_url`, `logo_url`, `image_url`, `cover_url` or `url`).

Images already in the site live in `public/assets/` and are referenced as `/assets/...`.

### Rich text (`body_html`)
Long text is stored as simple HTML: paragraphs `<p>…</p>`, lists `<ul><li>…</li></ul>`,
links `<a href="/pmkvy">…</a>`. Only trusted staff should have dashboard access.

---

## Developing locally

```bash
npm install
cp .env.example .env.local        # then fill in the values
npm run dev                        # http://localhost:3000, reads Supabase
npm run dev:local                  # preview using supabase/seed-data.json instead of the database
```

To regenerate `supabase/02_seed.sql` after editing `supabase/seed-data.json`: `npm run seed:sql`.

## Project structure

```
app/                 Pages (Next.js App Router) and /api/revalidate
components/          Header, footer, slideshows, tabs, team search, partner form, …
lib/content.js       Loads all content from Supabase (cached, tag "content")
public/assets/       Logos and leadership portraits
supabase/            Database schema, starting content and instant-update trigger
```
