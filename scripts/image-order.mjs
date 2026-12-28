import fs from "node:fs";
import path from "node:path";

export const ORDER_SOURCES = [
  {
    name: "moments",
    dir: "src/assets/moments",
    manifest: "src/data/momentsOrder.json",
    virtualId: "virtual:moments-order",
    importer: "src/moments.js",
  },
  {
    name: "ministries",
    dir: "src/assets/ministries",
    manifest: "src/data/ministriesOrder.json",
    virtualId: "virtual:ministries-order",
    importer: "src/gallery.js",
  },
];

const IMAGE_RE = /\.(jpe?g|png|webp|avif|gif)$/i;

function readManifest(manifestPath) {
  try {
    const parsed = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function listFolderImages(baseDir) {
  if (!fs.existsSync(baseDir)) return [];

  const images = [];
  const folders = fs
    .readdirSync(baseDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

  for (const folder of folders) {
    const dirPath = path.join(baseDir, folder.name);
    const files = fs
      .readdirSync(dirPath, { withFileTypes: true })
      .filter((entry) => entry.isFile() && IMAGE_RE.test(entry.name))
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

    for (const file of files) {
      const fullPath = path.join(dirPath, file.name);
      images.push({
        key: `${folder.name}/${file.name}`,
        mtimeMs: fs.statSync(fullPath).mtimeMs,
      });
    }
  }

  return images;
}

/**
 * Keeps an order manifest in sync with <dir>/<folder>/ images.
 * Higher numbers are newer, so a freshly inserted photo is listed first while
 * previously inserted photos move down. Existing order is never reshuffled.
 */
export function syncImageOrder(root, source) {
  const baseDir = path.resolve(root, source.dir);
  const manifestPath = path.resolve(root, source.manifest);
  const previous = readManifest(manifestPath);

  const manifest = {};
  for (const [key, value] of Object.entries(previous)) {
    if (typeof value === "number" && Number.isFinite(value)) manifest[key] = value;
  }

  const images = listFolderImages(baseDir);
  const existingKeys = new Set(images.map((image) => image.key));

  // Remove entries for photos that were deleted or moved out.
  for (const key of Object.keys(manifest)) {
    if (!existingKeys.has(key)) delete manifest[key];
  }

  const added = images.filter((image) => !(image.key in manifest));
  if (added.length > 0) {
    let nextOrder = Math.max(0, ...Object.values(manifest)) + 1;

    // Multiple files dropped in together are added oldest-first so the newest
    // one ends up with the highest number and appears at the top.
    added.sort(
      (a, b) =>
        a.mtimeMs - b.mtimeMs ||
        a.key.localeCompare(b.key, undefined, { numeric: true })
    );

    for (const image of added) {
      manifest[image.key] = nextOrder++;
    }
  }

  const sortedManifest = Object.fromEntries(
    Object.keys(manifest)
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((key) => [key, manifest[key]])
  );
  const output = `${JSON.stringify(sortedManifest, null, 2)}\n`;

  fs.mkdirSync(path.dirname(manifestPath), { recursive: true });
  const current = fs.existsSync(manifestPath)
    ? fs.readFileSync(manifestPath, "utf8")
    : "";
  if (current !== output) fs.writeFileSync(manifestPath, output);

  return sortedManifest;
}
