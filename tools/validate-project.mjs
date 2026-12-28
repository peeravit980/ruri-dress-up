/* RuRi Dress Up — Automated Version & Zero-Duplicate Validator (Phase 4) (build# ver 1.03) */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { MODULE_VERSIONS } from '../core/version-manifest.js';

const root = path.resolve(import.meta.dirname, '..');
let errors = 0;

const MIN_COUNTS = {
  eyes: 36,
  hair: 50,
  tops: 50,
  bottoms: 45,
  socks: 20,
  shoes: 25,
  bags: 20,
  backgrounds: 21,
  'animations-basic': 20,
  'animations-dance': 30,
  fx: 6
};
const DRESS_UP = new Set(['eyes', 'hair', 'tops', 'bottoms', 'socks', 'shoes', 'bags']);
const counts = {};

function fail(msg) {
  console.error(`FAIL: ${msg}`);
  errors++;
}

for (const name of Object.keys(MODULE_VERSIONS)) {
  const file = path.join(root, 'modules', name, 'index.js');
  if (!fs.existsSync(file)) {
    fail(`Missing module file: modules/${name}/index.js`);
    continue;
  }
  const raw = fs.readFileSync(file, 'utf8');
  if ((DRESS_UP.has(name) || name === 'fx') && /<linearGradient|<radialGradient/i.test(raw)) {
    fail(`Forbidden gradient definition inside modules/${name}/index.js`);
  }
  if ((['tops', 'bottoms', 'socks', 'shoes', 'bags', 'backgrounds'].includes(name)) && /stroke="#4A3759"/i.test(raw)) {
    fail(`Legacy #4A3759 stroke found in modules/${name}/index.js`);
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
    const genders = new Set();
    for (const it of mod.ITEMS) {
      if (ids.has(it.id)) fail(`Duplicate id "${it.id}" in ${name}`);
      ids.add(it.id);
      if (namesTh.has(it.name.th)) fail(`Duplicate TH name "${it.name.th}" in ${name}`);
      namesTh.add(it.name.th);
      if (namesEn.has(it.name.en)) fail(`Duplicate EN name "${it.name.en}" in ${name}`);
      namesEn.add(it.name.en);
      if (it.gender) genders.add(it.gender);
      const sig = typeof it.sample === 'function'
        ? it.sample.toString().replace(/\s+/g, '')
        : typeof it.animate === 'function'
          ? JSON.stringify([it.backSvg, it.animate.toString().replace(/\s+/g, '')])
          : JSON.stringify([it.svg, it.back, it.front, it.torso, it.sleeveL, it.sleeveR, it.hip, it.legL, it.legR, it.left, it.right]);
      if (signatures.has(sig)) fail(`Duplicate geometry/animation signature for "${it.id}" in ${name}`);
      signatures.add(sig);
    }
    counts[name] = mod.ITEMS.length;
    if (MIN_COUNTS[name] && mod.ITEMS.length < MIN_COUNTS[name]) {
      fail(`${name} count ${mod.ITEMS.length} < target ${MIN_COUNTS[name]}`);
    }
    if (DRESS_UP.has(name) && !(genders.has('female') && genders.has('male') && genders.has('nonbinary'))) {
      fail(`Missing gender coverage (female/male/nonbinary) in ${name}`);
    }
    console.log(`OK: ${name} (${mod.ITEMS.length} unique items, v${mod.MODULE_VERSION})`);
  } else {
    console.log(`OK: ${name} (v${mod.MODULE_VERSION})`);
  }
}

const combos = (counts.tops || 0) * (counts.bottoms || 0);
if (combos < 2000) fail(`Outfit combos ${combos} < 2000`);
else console.log(`OK: Outfit combos = ${counts.tops} x ${counts.bottoms} = ${combos} (>= 2,000)`);
const totalAnims = (counts['animations-basic'] || 0) + (counts['animations-dance'] || 0);
if (totalAnims < 50) fail(`Total animations ${totalAnims} < 50`);
else console.log(`OK: Animations = ${counts['animations-basic']} basic + ${counts['animations-dance']} dance = ${totalAnims}`);
const manifestJson = JSON.parse(fs.readFileSync(path.join(root, 'manifest.webmanifest'), 'utf8'));
if (manifestJson.display !== 'standalone' || !manifestJson.start_url || !Array.isArray(manifestJson.icons) || manifestJson.icons.length < 1) {
  fail('manifest.webmanifest missing standalone display, start_url, or icons');
} else {
  console.log(`OK: manifest.webmanifest valid (start_url=${manifestJson.start_url})`);
}

if (errors > 0) {
  console.error(`\nValidation failed with ${errors} error(s).`);
  process.exit(1);
}
console.log('\nValidation passed: 0 errors, 0 duplicates.');
