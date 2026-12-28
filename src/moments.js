import manifest from "virtual:moments-order";

const modules = import.meta.glob(
  "./assets/moments/*/*.{jpg,jpeg,png,webp,avif,gif,JPG,JPEG,PNG,WEBP,AVIF,GIF}",
  { eager: true, query: "?url", import: "default" }
);

const photosByGathering = new Map();

for (const [modulePath, src] of Object.entries(modules)) {
  const match = modulePath.match(/^\.\/assets\/moments\/([^/]+)\/([^/]+)$/);
  if (!match) continue;

  const [, gatheringId, fileName] = match;
  const key = `${gatheringId}/${fileName}`;
  if (!photosByGathering.has(gatheringId)) photosByGathering.set(gatheringId, []);
  photosByGathering.get(gatheringId).push({
    src,
    fileName,
    order: typeof manifest[key] === "number" ? manifest[key] : -1,
  });
}

for (const photos of photosByGathering.values()) {
  // Higher order means added more recently, so it appears first.
  photos.sort(
    (a, b) =>
      b.order - a.order ||
      a.fileName.localeCompare(b.fileName, undefined, { numeric: true })
  );
}

export function momentPhotosFor(gatheringId) {
  return photosByGathering.get(gatheringId) || [];
}
