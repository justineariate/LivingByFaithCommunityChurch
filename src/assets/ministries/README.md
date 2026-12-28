# Ministry Galleries

Add photos for each ministry in its folder:

```text
src/assets/ministries/<slug>/
```

Examples:

```text
src/assets/ministries/youth/
src/assets/ministries/kids/
```

Supported image files: `jpg`, `jpeg`, `png`, `webp`, `avif`, `gif`.

Photos appear on each ministry page automatically. Newly inserted photos appear
first, and earlier photos move down. The order is saved in
`src/data/ministriesOrder.json`, which is updated automatically when running
the dev server or building the site.
