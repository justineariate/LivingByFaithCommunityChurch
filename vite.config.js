import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { MOMENTS_DIR, syncMomentsOrder } from "./scripts/moments-order.mjs";

const MOMENTS_ORDER_ID = "virtual:moments-order";
const RESOLVED_MOMENTS_ORDER_ID = `\0${MOMENTS_ORDER_ID}`;
const IMAGE_RE = /\.(jpe?g|png|webp|avif|gif)$/i;

function momentsOrderPlugin() {
  let root = process.cwd();
  let manifest = {};

  const sync = () => {
    manifest = syncMomentsOrder(root);
  };

  return {
    name: "moments-order",
    configResolved(resolvedConfig) {
      root = resolvedConfig.root;
    },
    buildStart() {
      sync();
    },
    resolveId(id) {
      if (id === MOMENTS_ORDER_ID) return RESOLVED_MOMENTS_ORDER_ID;
    },
    load(id) {
      if (id === RESOLVED_MOMENTS_ORDER_ID) {
        return `export default ${JSON.stringify(manifest)};`;
      }
    },
    configureServer(server) {
      sync();

      const momentsDir = path.resolve(root, MOMENTS_DIR);

      const refresh = (file) => {
        const relative = path.relative(momentsDir, file);
        if (
          !relative ||
          relative.startsWith("..") ||
          path.isAbsolute(relative) ||
          !IMAGE_RE.test(file)
        ) {
          return;
        }

        sync();

        const orderModule = server.moduleGraph.getModuleById(
          RESOLVED_MOMENTS_ORDER_ID
        );
        if (orderModule) server.moduleGraph.invalidateModule(orderModule);

        const globImporters =
          server.moduleGraph.getModulesByFile(path.resolve(root, "src/moments.js")) ||
          [];
        for (const moduleNode of globImporters) {
          server.moduleGraph.invalidateModule(moduleNode);
        }

        // Let Vite finish processing the added/removed asset before reloading.
        setTimeout(() => server.ws.send({ type: "full-reload" }), 50);
      };

      server.watcher.on("add", refresh);
      server.watcher.on("unlink", refresh);
    },
  };
}

export default defineConfig({
  plugins: [react(), momentsOrderPlugin()],
  server: {
    port: 5173,
    open: true,
  },
});
