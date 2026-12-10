# Supabase backend for the /admin portal

Project: **annavaram-devasthanam** (org `Samrudh2006's Org`, region South Asia / Mumbai `ap-south-1`).
Dashboard: https://supabase.com/dashboard/project/utnrogbxyndihnodszzt

## Tables

| Table | Holds |
| --- | --- |
| `temple_timings` | daily ritual schedule (time, ritual, notes) |
| `festivals` | festival name, lunar timing, season, start/end dates, image |
| `sevas` | seva name, category, rate, price, timing, booking URL |
| `halls_tariffs` | hall and room rents (`category` = hall / room / cottage / stage / parking / other) |
| `gallery_items` | photo path, title, caption, category, credit |
| `announcements` | notice title, category, summary, verified date, link, pinned |
| `page_content` | editable page blocks keyed by `page` + `block_key` |
| `site_status` | single row: live darshan status, queue wait, vratham batch |
| `admin_users` | which auth accounts may write (checked by `public.is_admin()`) |

Bilingual fields are `jsonb` shaped `{ "en": "...", "te": "..." }`.

## Access rules

* `anon` (visitors) can `select` rows where `published = true` only.
* `authenticated` can read and write, but write policies require a row in `admin_users` for that account.
* `admin_users` has RLS on and no policies: only the security-definer `public.is_admin()` reads it.

## Applying

`supabase/schema.sql` is idempotent. Paste it into the SQL editor and run.

## App wiring

* `src/lib/supabase.ts` - client (publishable key, safe to ship).
* `src/lib/content.ts` - typed reads/writes.
* `src/lib/seedContent.ts` - one-click import of the content the site already ships with.
* `src/lib/useSiteContent.ts` - public-site hooks with a static fallback.
* `src/pages/Admin/AdminPortalPage.tsx` - the admin portal.

## Functions and SQL in this folder

- `functions/seva-mitra`: the assistant. Answers from the knowledge base first, then a chain of free model providers.
- `functions/seva-mitra-tts`: voice output with automatic fall-through between engines.
- `mitra-knowledge.sql` and `mitra-knowledge-expansion.sql`: the verified fact rows, each with its official source URL.
