/* RuRi Dress Up — Central Version Manifest (build# ver 1.07) */
export const MODULE_VERSION = '1.07';
export const APP_VERSION = '1.07';

export const CORE_VERSIONS = Object.freeze({
  'app': '1.07',
  'version-manifest': '1.07',
  'module-loader': '1.07',
  'app-state': '1.02',
  'chibi-rig': '1.03',
  'export-png': '1.01',
  'styles/main.css': '1.02',
  'manifest.webmanifest': '1.01',
  'sw.js': '1.07',
  'assets/icon.svg': '1.00'
});

export const MODULE_VERSIONS = Object.freeze({
  'i18n': '1.02',
  'body-skin': '1.01',
  'eyes': '1.02',
  'hair': '1.02',
  'tops': '1.03',
  'bottoms': '1.02',
  'socks': '1.02',
  'shoes': '1.02',
  'bags': '1.02',
  'backgrounds': '1.02',
  'animations-basic': '1.01',
  'animations-dance': '1.01',
  'fx': '1.00',
  'sfx': '1.00',
  'poki-sdk': '1.00',
  'save-slots': '1.00',
  'monetization': '1.01',
  'pwa-install': '1.00'
});

export function getModuleVersion(moduleName) {
  return MODULE_VERSIONS[moduleName] || APP_VERSION;
}

export function getModuleUrl(moduleName) {
  const ver = getModuleVersion(moduleName);
  return `../modules/${moduleName}/index.js?v=${ver}`;
}
