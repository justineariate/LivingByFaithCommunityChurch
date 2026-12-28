import manifest from "virtual:ministries-order";

// Manually add gallery photos without touching code:
//   src/assets/ministries/<slug>/  (e.g. src/assets/ministries/youth/)
// Newly inserted photos appear first; order is tracked in
// src/data/ministriesOrder.json automatically during dev/build.
const modules = import.meta.glob(
  "./assets/ministries/*/*.{jpg,jpeg,png,webp,avif,gif,JPG,JPEG,PNG,WEBP,AVIF,GIF}",
  { eager: true, query: "?url", import: "default" }
);

export function galleryFor(slug) {
  const prefix = `./assets/ministries/${slug}/`;
  return Object.entries(modules)
    .filter(([modulePath]) => modulePath.startsWith(prefix))
    .map(([modulePath, url]) => {
      const fileName = modulePath.slice(prefix.length);
      const order = manifest[`${slug}/${fileName}`];
      return {
        url,
        fileName,
        order: typeof order === "number" ? order : -1,
      };
    })
    .sort(
      (a, b) =>
        b.order - a.order ||
        a.fileName.localeCompare(b.fileName, undefined, { numeric: true })
    )
    .map((photo) => photo.url);
}
