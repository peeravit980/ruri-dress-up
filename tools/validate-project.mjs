/* RuRi Dress Up — Automated Version & Zero-Duplicate Validator (build# ver 1.00) */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { MODULE_VERSIONS } from '../core/version-manifest.js';

const root = path.resolve(import.meta.dirname, '..');
let errors = 0;

function fail(msg) {
  console.error(`FAIL: ${msg}`);
  errors++;
}

const modules = Object.keys(MODULE_VERSIONS);
for (const name of modules) {
  const file = path.join(root, 'modules', name, 'index.js');
  if (!fs.existsSync(file)) {
    fail(`Missing module file: modules/${name}/index.js`);
    continue;
  }
  const mod = await import(pathToFileURL(file).href);
  if (mod.MODULE_VERSION !== MODULE_VERSIONS[name]) {
    fail(`Version mismatch in ${name}: manifest=${MODULE_VERSIONS[name]}, module=${mod.MODULE_VERSION}`);
  }
  if (Array.isArray(mod.ITEMS)) {
    const ids = new Set();
    const namesTh = new Set();
    const namesEn = new Set();
    const signatures = new Set();
    for (const it of mod.ITEMS) {
      if (ids.has(it.id)) fail(`Duplicate id "${it.id}" in ${name}`);
      ids.add(it.id);
      if (namesTh.has(it.name.th)) fail(`Duplicate TH name "${it.name.th}" in ${name}`);
      namesTh.add(it.name.th);
      if (namesEn.has(it.name.en)) fail(`Duplicate EN name "${it.name.en}" in ${name}`);
      namesEn.add(it.name.en);
      const sig = typeof it.sample === 'function'
        ? it.sample.toString().replace(/\s+/g, '')
        : JSON.stringify([it.svg, it.back, it.front, it.torso, it.sleeveL, it.sleeveR, it.hip, it.legL, it.legR, it.left, it.right]);
      if (signatures.has(sig)) fail(`Duplicate geometry/animation signature for "${it.id}" in ${name}`);
      signatures.add(sig);
    }
    console.log(`OK: ${name} (${mod.ITEMS.length} unique items, v${mod.MODULE_VERSION})`);
  } else {
    console.log(`OK: ${name} (v${mod.MODULE_VERSION})`);
  }
}

if (errors > 0) {
  console.error(`\nValidation failed with ${errors} error(s).`);
  process.exit(1);
}
console.log('\nValidation passed: 0 errors, 0 duplicates.');
