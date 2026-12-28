/* RuRi Dress Up — Central Version Manifest (build# ver 1.03) */
export const MODULE_VERSION = '1.03';
export const APP_VERSION = '1.03';

export const CORE_VERSIONS = Object.freeze({
  'app': '1.03',
  'version-manifest': '1.03',
  'module-loader': '1.03',
  'app-state': '1.00',
  'chibi-rig': '1.01',
  'export-png': '1.01',
  'styles/main.css': '1.01',
  'manifest.webmanifest': '1.00',
  'sw.js': '1.03',
  'assets/icon.svg': '1.00'
});

export const MODULE_VERSIONS = Object.freeze({
  'i18n': '1.01',
  'body-skin': '1.01',
  'eyes': '1.01',
  'hair': '1.01',
  'tops': '1.01',
  'bottoms': '1.01',
  'socks': '1.01',
  'shoes': '1.01',
  'bags': '1.01',
  'backgrounds': '1.01',
  'animations-basic': '1.01',
  'animations-dance': '1.01',
  'save-slots': '1.00',
  'monetization': '1.00',
  'pwa-install': '1.00'
});

export function getModuleVersion(moduleName) {
  return MODULE_VERSIONS[moduleName] || APP_VERSION;
}

export function getModuleUrl(moduleName) {
  const ver = getModuleVersion(moduleName);
  return `../modules/${moduleName}/index.js?v=${ver}`;
}
