/* RuRi Dress Up — Lazy Module Loader with Cache Busting (build# ver 1.05) */
import { getModuleUrl, getModuleVersion } from './version-manifest.js?v=1.05';

export const MODULE_VERSION = '1.05';

const loadedModules = new Map();
const pendingLoads = new Map();

/**
 * Dynamically load a module only when needed, appending `?v=<version>`
 * from `version-manifest.js` to bust browser and Cloudflare caches.
 */
export async function loadModule(name) {
  if (loadedModules.has(name)) {
    return loadedModules.get(name);
  }
  if (pendingLoads.has(name)) {
    return pendingLoads.get(name);
  }

  const url = getModuleUrl(name);
  const expectedVer = getModuleVersion(name);

  const promise = import(url)
    .then((mod) => {
      if (mod.MODULE_VERSION && mod.MODULE_VERSION !== expectedVer) {
        console.warn(`[ModuleLoader] Version mismatch for "${name}": manifest=${expectedVer}, module=${mod.MODULE_VERSION}`);
      }
      loadedModules.set(name, mod);
      pendingLoads.delete(name);
      return mod;
    })
    .catch((err) => {
      pendingLoads.delete(name);
      console.error(`[ModuleLoader] Failed to load "${name}" (${url}):`, err);
      throw err;
    });

  pendingLoads.set(name, promise);
  return promise;
}

export function getLoadedModule(name) {
  return loadedModules.get(name) || null;
}

export function isModuleLoaded(name) {
  return loadedModules.has(name);
}
