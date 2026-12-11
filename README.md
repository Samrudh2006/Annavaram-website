# Annavaram Devasthanam (unofficial fan-made site)

A visitor guide for Sri Veera Venkata Satyanarayana Swamy Vari Devasthanam on Ratnagiri Hill, Annavaram, Andhra Pradesh.

**This is an unofficial, fan-made website. It is not run by the Devasthanam.** Always confirm darshan timings, seva rates and festival dates on the official site: https://www.annavaramdevasthanam.nic.in/

Nothing here takes payments. Donations and seva bookings happen only on the official portal.

## What is in it

Home, About, Darshan & Sevas, Festivals, Stay & Guide, Gallery, FAQ & Contact and a 404 page. The site works in English and Telugu. There is also a small helper chat (Seva Mitra) that answers from a built-in list of verified information.

## Run it

You need Node 20 or newer.

```bash
npm ci
npm run dev        # local dev server
npm run build      # type-check and production build into dist/
npm run preview    # serve the build locally
```

Built with React, TypeScript, Vite, Tailwind CSS, framer-motion, GSAP, Leaflet and Swiper.

## Deploy

A GitHub Actions workflow (`.github/workflows/pages.yml`) builds the site and publishes it to GitHub Pages on every push to `main`. It sets `VITE_BASE=/Annavaram-website/` so assets and routes work under the project path, and copies `index.html` to `404.html` so deep links open.

The Seva Mitra live-AI function in `functions/api/` needs Cloudflare Pages Functions. On GitHub Pages it is not available, and the chat falls back to its built-in answers.

## Data and credits

Rates, timings and festival dates were copied from the official site on 8 December 2026 and have not been re-checked against it yet. Treat them as a snapshot, not as current information. Photos and tariff details come from the official Devasthanam website and other public sources, and their reuse rights are not confirmed. Credits will be added before any public launch.

## Security headers, and what GitHub Pages cannot do

The site sets a Content-Security-Policy through a `<meta http-equiv>` tag in `index.html`, which covers scripts, styles, fonts, images, media, frames and network calls, and a referrer policy through `<meta name="referrer">`. Those two are live in production.

GitHub Pages serves static files and cannot send response headers, so `public/_headers` is ignored there. It is kept anyway, and its `Content-Security-Policy` is byte-identical to the meta tag plus `frame-ancestors 'none'`, so a host that honours the file would enforce the same policy rather than a looser one. If the meta tag changes, change that line in the same commit.

Still unset in production, because no meta equivalent exists:

- `X-Frame-Options` / `frame-ancestors` (clickjacking protection)
- `X-Content-Type-Options: nosniff`
- `Permissions-Policy`
- `Cross-Origin-Opener-Policy` / `Cross-Origin-Resource-Policy`

HSTS is sent by GitHub Pages itself. Setting the missing headers needs a host or proxy that can rewrite responses; that is a DNS and account decision for the owner, not something the repository can do. The owner has decided to accept the gap for now and keep the github.io URL.

## Monitoring, honestly

This is a static site on GitHub Pages: there is no server process, so there is no `/metrics` endpoint to scrape and no place to run Prometheus, Grafana or Uptime Kuma inside this project. What can be monitored today is external uptime only, from a separate checker pointed at the live URL and the `/te/` route. If a host is ever available for the open-source stack, the natural next step is Uptime Kuma for availability plus a small Prometheus exporter for the Supabase functions.
