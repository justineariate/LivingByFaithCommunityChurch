# Living by Faith Community Church — Website

Built with React + Vite, design inspired by the Larpr reference by Bryl Lim.

## Quickstart
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production → /dist/
npm run preview  # preview the build
```

## Edit Content First
Almost everything is in **`src/content.js`**. Start there:
- `CHURCH` — name, address, service time, phone, email, socials, map query
- `SERVICE_TIMES` — Sunday/midweek gatherings
- `SERMONS` / `SERIES` — teaching archive + filters
- `EVENTS` — upcoming events (featured has `featured: true`)
- `VALUES`, `BELIEFS`, `TIMELINE`, `LEADERSHIP` — About page
- `GIVING_METHODS`, `GIVE_AMOUNTS`, `GIVE_IMPACT`, `GIVE_STATS`, `FAQ` — Give/Contact

## Pages
| Route | Key content |
|-------|-------------|
| `/` | Hero (stained‑glass arch), welcome, visit, sermons, events, give, subscribe |
| `/about` | Story, 4 values, 5 timeline entries, 4 leaders, 6 beliefs |
| `/sermons` | Featured message, series filter, archive, modal detail |
| `/events` | Featured event, weekly rhythm, full list + ICS export |
| `/give` | Gift builder, 3 giving methods, impact breakdown |
| `/contact` | Form, service details, map, FAQs |

## Design Highlights
- **CSS‑only stained‑glass hero** — 21 panes, no images needed
- **Warm cream + near‑black ink + one orange accent** — `--cream: #f2f1ee`, `--ink: #0a0a0a`, `--orange: #e96e3a`
- **Inter / Unbounded / JetBrains Mono** — Google‑font stack at the top of `src/index.css`
- **Rounded bento cards** with tone‑colored feature icons
- **Glass navigation** — sticky, blurred, with mobile hamburger
- **Motion respects `prefers-reduced-motion`**
- **Forms**: contact opens visitor's email; give never collects card details

## Deploy
`npm run build` outputs to `dist/`. On Netlify add `_redirects`:
```
/* /index.html 200
```
Vercel and Cloudflare Pages handle SPA fallback automatically.

---
**Finished:** 2026‑12‑01 · Living by Faith Community Church, Nagcarlan, Laguna