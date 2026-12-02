// Manually add gallery photos without touching code:
//   src/assets/ministries/<slug>/  (e.g. src/assets/ministries/youth/)
// File names decide the order (sorted alphabetically).
const modules = import.meta.glob(
  "./assets/ministries/**/*.{jpg,jpeg,png,webp,avif,gif,JPG,JPEG,PNG,WEBP,AVIF,GIF}",
  { eager: true, query: "?url", import: "default" }
);

export function galleryFor(slug) {
  const prefix = `./assets/ministries/${slug}/`;
  return Object.entries(modules)
    .filter(([path]) => path.startsWith(prefix))
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, url]) => url);
}
