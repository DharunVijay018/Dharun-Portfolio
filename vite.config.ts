import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const VIRTUAL_MODULE_ID = 'virtual:available-assets';
const RESOLVED_VIRTUAL_MODULE_ID = `\0${VIRTUAL_MODULE_ID}`;

function collectFiles(dir: string, publicRoot: string, out: string[] = []): string[] {
  if (!fs.existsSync(dir)) return out;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectFiles(fullPath, publicRoot, out);
    } else if (entry.isFile() && !entry.name.startsWith('.')) {
      const relative = path.relative(publicRoot, fullPath).split(path.sep).join('/');
      out.push(`/${relative}`);
    }
  }
  return out;
}

function assetManifestPlugin(): Plugin {
  let rootDir = process.cwd();

  return {
    name: 'portfolio-asset-manifest',
    configResolved(config) {
      rootDir = config.root;
    },
    resolveId(id) {
      if (id === VIRTUAL_MODULE_ID) {
        return RESOLVED_VIRTUAL_MODULE_ID;
      }
      return undefined;
    },
    load(id) {
      if (id === RESOLVED_VIRTUAL_MODULE_ID) {
        const publicDir = path.join(rootDir, 'public');
        const assetsDir = path.join(publicDir, 'assets');
        const files = collectFiles(assetsDir, publicDir);
        return `export const availableAssets = new Set(${JSON.stringify(files)});`;
      }
      return undefined;
    },
    configureServer(server) {
      const assetsDir = path.join(rootDir, 'public', 'assets');
      server.watcher.add(assetsDir);
      const reloadManifest = (changedPath: string) => {
        if (changedPath.includes(`${path.sep}public${path.sep}assets${path.sep}`)) {
          const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_MODULE_ID);
          if (mod) {
            server.moduleGraph.invalidateModule(mod);
          }
          server.ws.send({ type: 'full-reload' });
        }
      };
      server.watcher.on('add', reloadManifest);
      server.watcher.on('unlink', reloadManifest);
    },
  };
}

export default defineConfig({
  plugins: [react(), assetManifestPlugin()],
});
