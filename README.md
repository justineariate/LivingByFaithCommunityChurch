# Living by Faith Community Church — Website

A React + Vite single‑page site for **Living by Faith Community Church** (Nagcarlan, Laguna).
Calm, minimal, photo‑forward. No backend — all content lives in one file.

- React 18 · React Router 6 · Vite 5
- No styling library, no form service required (see *Forms*)
- SPA fallback needed on deploy (see *Deploy*)

## Quickstart

```bash
npm install
npm run dev      # Vite dev server → http://localhost:5173 (e.g. --port 5178)
npm run build    # production → /dist/
npm run preview  # serve the build (default http://localhost:4173)
```

`npm run build` passes cleanly; `dist/` is generated output and is git‑ignored.

## Project structure

```
index.html                 # Google Fonts, root #root, SPA shell
vite.config.js             # React plugin
src/
  main.jsx                 # mounts <App/> inside BrowserRouter
  App.jsx                  # routes + ScrollToTop + Nav/Footer shell
  content.js               # ✅ EDIT THIS FIRST — all site copy & data
  gallery.js               # auto-discovers ministry photos (import.meta.glob)
  index.css                # imports styles/* + small brand rules
  pages/                   # Home · About · Ministry · Events · Contact
  components/              # Nav · Footer · Brand · Icon · Modal · PageTop · Reveal
  styles/                  # base.css · home.css · pages.css · polish.css
  assets/ministries/       # per-ministry image folders (auto-loaded)
public/                    # copied verbatim → site root
```

## Edit content first — `src/content.js`

Almost everything you see on the site comes from here. Swap names, times, links,
and events without touching layout.

| Export | What it controls |
|--------|------------------|
| `CHURCH` | name, shortName, initials, tagline, address, `mapsQuery`/`mapLocation`, `directionsUrl`, phone, **`email`** (`livingbyfaithcc@gmail.com`), `formEndpoint`, `service`, `serviceShort`, `languages`, `socials` (Facebook/Instagram/YouTube) |
| `SERVICE_TIMES` | Monday Dawn Watch 5:00 AM · Friday Prayer Meeting 4:00 PM · Sunday Service 9:00 AM · Sunday Youth Fellowship 4:00 PM |
| `NAV_LINKS` | floating navbar items (Home · About · Events · Contact) |
| `MARQUEE` | scrolling marquee phrases — **Faith · Love · Hope** are separate items |
| `HERO_IMAGES` | `/hero1.jpg` … `/hero5.jpg`, crossfading carousel inside the hero arch |
| `DAILY_VERSES` | “A word for today” — picks one of 8 by day‑of‑year, stable per day |
| `EXPECT` | what to expect / visit details |
| `STATS` | hero stat strip |
| `VALUES` | 4 core values (About) |
| `BELIEFS` | 6 beliefs (About) |
| `MINISTRIES` | 6 ministries — title, blurb, `slug`, photo, optional `gallery`, `links`, `youtube` |
| `LEADERSHIP` | 4 leaders (About + leadership lightbox) |
| `EVENTS` | events list (Events page + home data) |
| `WEEKLY_RHYTHM` | weekly rhythm cards (Events) |
| `CONTACT_TOPICS` | Contact form topic dropdown |
| `FAQS` | FAQ section |

## Pages

| Route | Content |
|-------|---------|
| `/` | **Home** — floating nav, hero (arched crossfading carousel, 3 hero cards, stat strip), daily verse, celebration marquee, ministry cards, service times, values, Sunday mornings map, upcoming section |
| `/about` | **About** — story, 4 values, 6 beliefs, 6 ministry cards, 4 leadership cards (lightbox), “what shapes us”, map, FAQ |
| `/ministries/:slug` | **Ministry detail** — `youth`, `kids`, `school`, `music`, `media`, `prison`; intro + full auto-loaded photo gallery with hover + lightbox |
| `/events` | **Events** — hero, next-event modal, “Show all events / Hide events” toggle, weekly rhythm, “Get connected” |
| `/contact` | **Contact** — quick keys, form, service times, map, church office, FAQs |
| `*` | redirects to `/` |

Scroll resets to top on navigation (`ScrollToTop` in `App.jsx`).

### Events page
- Collapsible **“Show all events / Hide events”** toggle (`aria-expanded`, targets `#all-events`).
- **No featured-event card and no event rows** are rendered; the **“Next event details”** button still opens the modal, which now shows **Not available**.
- Event rows are gone; the toggle reveals nothing yet (kept intentionally).
- **Weekly rhythm** grid (`WEEKLY_RHYTHM`) + **“Get connected”** block.
- Home page **Upcoming** section shows a friendly **“No upcoming events available right now.”** empty state, not event rows.

### Contact page
- Validated form (name, email, topic, message); inline errors; **`formEndpoint`** (Formspree/Basin/etc.) POST when set.
- **Fallback**: with no `formEndpoint`, opens the visitor’s email app (`mailto:livingbyfaithcc@gmail.com` with subject + body); success state says where it went.
- **Church office** card: phone + email only (no office hours).
- **Service times**, **embedded Google Map** (pinned to **JCOHFC Brgy. Manaol, Nagcarlan, Laguna**, red location marker, full color), **FAQs**.

## Ministries & photo galleries

- Photos live in **`src/assets/ministries/<slug>/`** (e.g. `youth/`, `kids/`, `school/`, `music/`, `media/`, `prison/`).
- **Auto-loaded**: `gallery.js` `import.meta.glob`s `jpg/jpeg/png/webp/avif/gif` (and uppercase), **sorted alphabetically (numeric-aware)**.
- `galleryFor(slug)` results are **merged with any explicit `gallery` array in `content.js` and de‑duplicated**.
- **Just drop image files into the folder — no code changes.** (Youth auto-loads all 48 images; Music shows `m1.jpg` + `m2.jpg`.)
- **Hover** previews, **click** opens a **lightbox**; **arrow keys / Esc** navigate/close. Empty ministry shows a “No photos yet” hint.
- Ministry cards on Home/About are clickable → `/ministries/:slug`.

### Public assets (`public/`, served at site root)
`hero1–5.jpg`, `profile.jpg`, `background.jpg`, `celebration/celebration1–6.jpg`, `leaders/*`, `whatshapeus/*`.
Celebration strip = straight row of image boxes, seamless marquee loop.

## Navigation
- Single **centered floating cream bar**: brand + links + **“Plan a visit”**.
- On scroll it turns **transparent/glassy** (`backdrop-filter`); light theme throughout.
- Mobile **hamburger** menu; closes on navigation. `NAV_LINKS` from `content.js`.

## Design system (`src/styles/`)
- `base.css` — tokens + reset. **`--page #fff` · `--cream/--surface #f2f1ee` · `--ink #0a0a0a` · `--ink2` · `--muted` · `--orange #e96e3a` · `--orange-dark` · tone palettes**, radii, `.chip`, `.key`, focus ring.
- `home.css` — hero, marquee, celebration, map, upcoming empty state, service times.
- `pages.css` — About / Events / Contact / Ministry + weekly rhythm + gallery/lightbox.
- `polish.css` — **append‑only override stack; last matching rule wins.** New tweaks go at the end.
- **Pages have a plain background** (no body photo; Home photo background removed).
- **Fonts**: Inter · JetBrains Mono · Unbounded (Google Fonts CDN, preconnected).
- **Motion respects `prefers-reduced-motion`.** Light `color-scheme`.
- **Note:** `home.css` / `pages.css` / `polish.css` contain non‑UTF‑8 bytes; the `edit` tool rejects them — use Node with `latin1`, or append via a `.mjs`, or PowerShell.

## Forms
- Contact opens the visitor’s email app by default; no card details are ever collected anywhere.
- Optional `CHURCH.formEndpoint` switches to a real HTTP POST.

## Deploy
`npm run build` outputs `dist/`. **SPA fallback** required.

Netlify `_redirects`:
```
/* /index.html 200
```
Vercel & Cloudflare Pages handle SPA fallback automatically.

`.gitignore` excludes `node_modules/`, `dist/`, env files, `*.log`, OS junk.

---
**Living by Faith Community Church** · Purok 5, Brgy. Manaol, Nagcarlan, Laguna · `livingbyfaithcc@gmail.com`
*Last updated 2026‑12‑02.*
