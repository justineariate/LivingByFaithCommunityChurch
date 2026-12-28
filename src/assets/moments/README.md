# Moments

Add photos for the two gathering galleries under `src/assets/moments/`:

```text
src/assets/moments/youth-gathering/
src/assets/moments/church-gathering/
```

Supported image files: `jpg`, `jpeg`, `png`, `webp`, `avif`, `gif`.

Photos are shown automatically on `/moments`. Newly inserted photos appear
first, and earlier photos move down. The order is saved in
`src/data/momentsOrder.json`, which is updated automatically when running the
dev server or building the site.
