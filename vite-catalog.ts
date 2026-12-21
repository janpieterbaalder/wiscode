import { resolve } from 'node:path';
import { runnerImport, type Plugin } from 'vite';

// Virtuele module `virtual:wiscode-catalog`: cursus- en lesgegevens zonder
// stappen, berekend uit src/content tijdens dev en build. Zo blijft de
// hoofdbundel klein terwijl elke cursus als eigen chunk laadt.

const ID = 'virtual:wiscode-catalog';
const RESOLVED = '\0' + ID;

export function wiscodeCatalog(): Plugin {
  let root = process.cwd();
  return {
    name: 'wiscode-catalog',
    configResolved(config) {
      root = config.root;
    },
    resolveId(id) {
      return id === ID ? RESOLVED : undefined;
    },
    async load(id) {
      if (id !== RESOLVED) return;
      const { module, dependencies } = await runnerImport<{ catalog: unknown }>(resolve(root, 'src/content/build-catalog.ts'), {
        root,
        configFile: false,
        logLevel: 'error',
      });
      for (const dep of dependencies) this.addWatchFile(dep);
      return `export default ${JSON.stringify(module.catalog)};`;
    },
    handleHotUpdate({ file, server }) {
      const f = file.replace(/\\/g, '/');
      if (!f.includes('/src/content/') && !f.endsWith('/src/types.ts')) return;
      const mod = server.moduleGraph.getModuleById(RESOLVED);
      if (mod) server.moduleGraph.invalidateModule(mod);
      server.ws.send({ type: 'full-reload' });
      return [];
    },
  };
}
