import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { ORDER_SOURCES, syncImageOrder } from "./scripts/image-order.mjs";

const IMAGE_RE = /\.(jpe?g|png|webp|avif|gif)$/i;
const RESOLVED_PREFIX = "\0";

function galleryOrderPlugin() {
  let root = process.cwd();
  const manifests = {};
  const resolvedIdFor = (source) => `${RESOLVED_PREFIX}${source.virtualId}`;

  const syncAll = () => {
    for (const source of ORDER_SOURCES) {
      manifests[source.name] = syncImageOrder(root, source);
    }
  };

  return {
    name: "gallery-order",
    configResolved(resolvedConfig) {
      root = resolvedConfig.root;
    },
    buildStart() {
      syncAll();
    },
    resolveId(id) {
      for (const source of ORDER_SOURCES) {
        if (id === source.virtualId) return resolvedIdFor(source);
      }
    },
    load(id) {
      for (const source of ORDER_SOURCES) {
        if (id === resolvedIdFor(source)) {
          return `export default ${JSON.stringify(manifests[source.name] || {})};`;
        }
      }
    },
    configureServer(server) {
      syncAll();

      const refresh = (file) => {
        if (!IMAGE_RE.test(file)) return;

        const matched = ORDER_SOURCES.find((source) => {
          const relative = path.relative(path.resolve(root, source.dir), file);
          return relative && !relative.startsWith("..") && !path.isAbsolute(relative);
        });
        if (!matched) return;

        syncAll();

        for (const source of ORDER_SOURCES) {
          const orderModule = server.moduleGraph.getModuleById(resolvedIdFor(source));
          if (orderModule) server.moduleGraph.invalidateModule(orderModule);

          const globImporters =
            server.moduleGraph.getModulesByFile(path.resolve(root, source.importer)) || [];
          for (const moduleNode of globImporters) {
            server.moduleGraph.invalidateModule(moduleNode);
          }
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
  plugins: [react(), galleryOrderPlugin()],
  server: {
    port: 5173,
    open: true,
  },
});
